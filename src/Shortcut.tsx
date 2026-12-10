type ShortcutProps = {
  name: string;
  url: string;
};

function Shortcut({ name, url }: ShortcutProps) {
  const isVSCode = url.startsWith("vscode://");

  const iconUrl = isVSCode
    ? "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg"
    : `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=128`;

  return (
    <a
      className="shortcut"
      href={url}
      target={isVSCode ? "_self" : "_blank"}
      rel="noopener noreferrer"
    >
      <img className="shortcut-icon" src={iconUrl} alt="" />
      <span>{name}</span>
    </a>
  );
}

export default Shortcut;