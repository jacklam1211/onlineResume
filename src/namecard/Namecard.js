import profile from '../data/profile';

/**
 * Right-hand fixed namecard on desktop and bottom contact card on mobile.
 */
function Namecard() {
  return (
    <div className="flex flex-col items-center justify-center px-6">
      <img
        className="w-36 h-36 sm:w-44 sm:h-44 lg:w-64 lg:h-64 rounded-full object-cover ring-1 ring-neutral-700"
        src={`${process.env.PUBLIC_URL}/icon.png`}
        alt={profile.name}
      />
      <p className="mt-4 text-sm tracking-widest uppercase text-neutral-400">
        {profile.location}
      </p>
      <div className="flex items-center mt-4 gap-3">
        <p className="text-lg lg:text-xl">Reach Me at:</p>
        {profile.socials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.name}
            title={social.name}
            {...(social.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
            className="transition-transform duration-200 hover:scale-110 hover:opacity-80"
          >
            <img
              className="object-cover h-8 w-8"
              src={social.icon}
              alt={social.name}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Namecard;
