// Email and phone are assembled by CSS (see .obf in globals.css) so the
// real address and number never appear in the HTML for scrapers to harvest.
export function ObfEmail() {
  return <span className="obf obf--email">sgc</span>;
}

export function ObfPhone() {
  return <span className="obf obf--phone">802</span>;
}
