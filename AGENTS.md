# Project architecture rules

- Keep public routing focused on the ALLCORE company profile; do not restore the remixed shop routes unless a storefront is requested, because this project is now a company website.
- Keep the staff workspace isolated in its static page and expose it only through the authenticated React host; seed it from Cloud before rendering and persist only changed records to avoid stale full-workspace overwrites.