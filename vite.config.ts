import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const workerCompatibility =
  'if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(i){return this[i<0?this.length+i:i]},configurable:true,writable:true});if(!String.prototype.at)Object.defineProperty(String.prototype,"at",{value:function(i){i=i<0?this.length+i:i;return this.charAt(i)||void 0},configurable:true,writable:true});';

export default defineConfig({
  base: "./",
  build: {
    target: "chrome70",
    rollupOptions: { input: { main: "index.html", pulse: "pulse/index.html" } },
  },
  worker: { rollupOptions: { output: { banner: workerCompatibility + "if(!String.prototype.replaceAll)Object.defineProperty(String.prototype,\"replaceAll\",{value:function(search,replacement){if(this==null)throw new TypeError(\"Invalid receiver\");if(search instanceof RegExp){if(!search.global)throw new TypeError(\"replaceAll requires a global RegExp\");return String(this).replace(search,replacement)}return String(this).replace(new RegExp(String(search).replace(/[.*+?^$\\x7b\\x7d()|[\\]\\\\]/g,\"\\\\banner: workerCompatibility\"),\"g\"),replacement)},configurable:true,writable:true});" } } },
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
  },
});
