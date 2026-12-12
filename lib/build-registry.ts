import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { MotionSpec } from "@/lib/spec";
import project from "../package.json";

interface RegistryFile {
  path: string;
  type: "registry:component" | "registry:lib";
  target: string;
  content: string;
}

export interface RegistryItem {
  $schema: string;
  name: string;
  type: "registry:component";
  title: string;
  description: string;
  dependencies: string[];
  devDependencies?: string[];
  files: RegistryFile[];
}

/** spec → shadcn registry-item JSON (self-contained: 각 파일의 content 포함). */
export function buildRegistryItem(spec: MotionSpec): RegistryItem {
  const componentPath = path.join(process.cwd(), "registry", spec.category, `${spec.slug}.tsx`);
  const shared = new Set<string>();
  // Installation flattens category directories. Keep shared and category-local
  // helpers together beside the installed component for both CLI and manual use.
  const componentSource = readFileSync(componentPath, "utf-8").replace(
    /(from\s+["'])\.\.\/(_lib\/[\w-]+)(?=["'])/g,
    (_, prefix, helper) => {
      shared.add(helper);
      return prefix + "./" + helper;
    },
  );

  const files: RegistryFile[] = [
    {
      path: `registry/${spec.category}/${spec.slug}.tsx`,
      type: "registry:component",
      target: `components/motionkit/${spec.slug}.tsx`,
      content: componentSource,
    },
  ];

  const helpers = new Set(Array.from(
    componentSource.matchAll(/from\s+["']\.\/(_lib\/[\w-]+)["']/g),
    (match) => match[1],
  ));
  for (const helper of helpers) {
    const folder = shared.has(helper) ? "" : spec.category;
    const extension = existsSync(path.join(process.cwd(), "registry", folder, helper + ".ts")) ? ".ts" : ".tsx";
    const filename = helper + extension;
    files.push({
      path: path.posix.join("registry", folder, filename),
      type: "registry:lib",
      target: `components/motionkit/${filename}`,
      content: readFileSync(path.join(process.cwd(), "registry", folder, filename), "utf-8"),
    });
  }

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: spec.slug,
    type: "registry:component",
    title: spec.name,
    description: spec.description,
    dependencies: spec.dependencies.map((name) => `${name}@${project.dependencies[name]}`),
    ...(spec.dependencies.includes("three") && {
      devDependencies: [`@types/three@${project.devDependencies["@types/three"]}`],
    }),
    files,
  };
}
