import ChannelCard from "./ChannelCard";

export default function ChannelGrid({ channels }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {channels.map((channel) => (
        <ChannelCard key={channel.label} channel={channel} />
      ))}
    </div>
  );
}
