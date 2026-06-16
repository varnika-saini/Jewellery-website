// Ambient declarations for non-code assets imported in TypeScript.
// This tells the editor's TypeScript server that side-effect imports like
//   import "./globals.css";
// are valid, silencing the TS2882 false-positive some editors show.
declare module "*.css";
