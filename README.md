# [Ankit Poudyal](https://ankitpoudyal.com/)

My experience, education, and links. I keep my [projects on GitHub](https://github.com/poudyalankit).

The site is a single static page with inline styles and a small script for job durations. No dependencies or compilation required.

- Preview with `python3 -m http.server 8000 --directory public` and open [localhost](http://localhost:8000).
- Edit `public/index.html`. Update both the displayed dates and the `datetime` values. Omit the end date element for a current role.
- Run `node --test` with Node 20 or newer. Netlify runs the same checks before publishing `public/` from `main`.
