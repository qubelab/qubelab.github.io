# Retired simulation pages

These pages were replaced by experiments in the pulse-sequence library. They are kept for reference and are not part of the website: the default GitHub Pages (Jekyll) build skips folders that start with an underscore, so do not add a `.nojekyll` file without excluding this folder.

Their model code is still in `pixel-assets/spin-academy/` (`modules.js`, `radical-modules.js`, `advanced-modules.js` and the matching physics files) and is still covered by the self-tests. Those three files now serve only these retired pages: every page of the website runs the experiment library instead. Open a page from a local copy of the repository to run it.

| Retired page | Replaced by |
|---|---|
| `coupled_nmr.html` | `tutorials/nmr_transfer.html#coupled-protons` |
| `dipolar_coupling.html` | `tutorials/epr_dipolar.html#deer-4p` |
| `rp_mary.html` | `tutorials/spin_chemistry.html#mary` |
| `rp_odmr.html` | `tutorials/spin_chemistry.html#rydmr` |
| `rp_cidnp.html` | `tutorials/spin_chemistry.html#cidnp-net` |
| `rp_cidep.html` | `tutorials/spin_chemistry.html#cidep-rpm` |
| `rp_trepr.html` | `tutorials/spin_chemistry.html#scrp-trepr` |
