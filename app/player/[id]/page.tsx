import GamePlayer from "./_components/GamePlayer";

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GamePlayer id={id} />;
}
