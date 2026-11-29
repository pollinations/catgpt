import { cpSync, mkdirSync } from "node:fs";
import { build } from "vite";

await build();
for (const folder of ["images", "public"]) {
    cpSync(folder, `dist/${folder}`, { recursive: true });
}

// Publish the original image URLs from the canonical files in images/.
cpSync("images/original-catgpt.png", "dist/images/original.png");
mkdirSync("dist/generated-examples", { recursive: true });
for (const image of [
    "example1.png",
    "example2.png",
    "example3.png",
    "example4.png",
    "original-catgpt.png",
    "original.png",
]) {
    cpSync(`dist/images/${image}`, `dist/generated-examples/${image}`);
}
