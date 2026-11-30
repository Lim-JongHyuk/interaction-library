import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { MotionSpec } from "@/lib/spec";

export interface RegistryFile {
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
  const componentSource = readFileSync(componentPath, "utf-8");

  const files: RegistryFile[] = [
    {
      path: `registry/${spec.category}/${spec.slug}.tsx`,
      type: "registry:component",
      target: `components/motionkit/${spec.slug}.tsx`,
      content: componentSource,
    },
  ];

  const helpers = new Set(
    Array.from(componentSource.matchAll(/\bfrom\s+["']\.\/_lib\/([a-z0-9-]+)["']/g), ([, name]) => name)
  );
  for (const name of helpers) {
    const helperDirectory = path.join(process.cwd(), "registry", spec.category, "_lib");
    const helperFile = [`${name}.ts`, `${name}.tsx`].find((file) => existsSync(path.join(helperDirectory, file)));
    if (!helperFile) throw new Error(`Missing registry helper: ${spec.category}/_lib/${name}`);
    files.push({
      path: `registry/${spec.category}/_lib/${helperFile}`,
      type: "registry:lib",
      target: `components/motionkit/_lib/${helperFile}`,
      content: readFileSync(path.join(helperDirectory, helperFile), "utf-8"),
    });
  }

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: spec.slug,
    type: "registry:component",
    title: spec.name,
    description: spec.description,
    dependencies: spec.dependencies,
    ...(spec.dependencies.includes("three") && { devDependencies: ["@types/three"] }),
    files,
  };
}
