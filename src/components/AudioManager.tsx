import { Volume2, VolumeX } from 'lucide-react';

interface AudioManagerProps {
  isMuted: boolean;
  onToggleMute: () => void;
}

export function AudioManager({ isMuted, onToggleMute }: AudioManagerProps) {
  return (
    <button
      type="button"
      onClick={onToggleMute}
      aria-label={isMuted ? 'Unmute background audio' : 'Mute background audio'}
      aria-pressed={!isMuted}
      className="px-3.5 py-2 rounded-lg border border-[#C9A227]/45 hover:border-[#C9A227] hover:bg-[#C9A227]/15 text-[#F5F0E8] text-xs font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
    >
      {isMuted ? (
        <VolumeX className="w-4 h-4 text-[#C9A227]" />
      ) : (
        <Volume2 className="w-4 h-4 text-[#C9A227]" />
      )}
      <span className="hidden sm:inline">{isMuted ? 'Sound Off' : 'Sound On'}</span>
    </button>
  );
}
