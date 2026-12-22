declare module "marked" {
  export const marked: {
    parse(source: string, options?: { mangle?: boolean; headerIds?: boolean }): string;
  };
}
