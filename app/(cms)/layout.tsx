import BodyScope from "./BodyScope";

export default function CmsLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BodyScope />
      {children}
    </>
  );
}
