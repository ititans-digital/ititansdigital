/** The office on two lines. It opens the map in a new tab when the dashboard has a map address. */
export const OfficeAddress = ({ site }) => {
  const lines = (
    <>
      {site.street}
      {site.street && <br />}
      {site.place}
    </>
  );
  return site.map ? (
    <a href={site.map} target="_blank" rel="noopener">
      {lines}
    </a>
  ) : (
    lines
  );
};
