interface MediaServiceLogoProps {
  logoClassName?: string;
  sloganClassName?: string;
  align?: 'start' | 'center';
}

export function MediaServiceLogo({
  logoClassName = 'h-7 sm:h-8 w-auto',
  sloganClassName = 'text-[10px] sm:text-[11px]',
  align = 'start',
}: MediaServiceLogoProps) {
  return (
    <div
      className={`inline-flex flex-col ${
        align === 'center' ? 'items-center' : 'items-start'
      } shrink-0`}
    >
      <img
        src="/assets/media-service-logo.png"
        alt="Media Service"
        className={`${logoClassName} object-contain block`}
      />
      <span
        className={`font-body font-medium text-[#475569] leading-tight mt-0.5 whitespace-nowrap ${sloganClassName}`}
      >
        Powered by GTPL Hathway Ltd.
      </span>
    </div>
  );
}
