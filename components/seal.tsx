/**
 * 「蒋」字姓氏印：篆书白文印。
 * public/art/seal.png 是只含透明度的印痕（印泥处不透明、留白处透明），
 * 这里把它当作遮罩，底色用主题的朱砂色，所以白天与夜间会自动跟随配色。
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Seal({ size = 28, className }: { size?: number; className?: string }) {
  const url = `url(${basePath}/art/seal.png)`;
  return (
    <span
      className={className}
      role="img"
      aria-label="蒋"
      style={{
        display: "inline-block",
        width: size,
        height: size,
        backgroundColor: "var(--red, #b3341d)",
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center"
      }}
    />
  );
}
