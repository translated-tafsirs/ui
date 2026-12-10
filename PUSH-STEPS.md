# Push to GitHub (run these yourself)
1. Unzip, then in the `ui` repo: `git checkout -b design-iteration-5`
2. Copy everything from the zip over the repo (it replaces the iteration-1 placeholder app; delete `components.json` and `src/components/ui` if they linger).
3. `npm install && npm run typecheck && npm run build`
4. `git add -A && git commit -m "Design iteration 5: full app, Quran ID sign-in, Quran Foundation content wiring"`
5. `git push -u origin design-iteration-5` and open a pull request. `main` stays untouched.
Never commit `.env.local`.
