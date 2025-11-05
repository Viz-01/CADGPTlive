
# CadGPT — Live version (ready for Vercel)

This is a lightweight Next.js app that provides a chat UI connected to OpenAI for CAD/FEA guidance.

## Steps to deploy (quick)
1. Create a new GitHub repository and upload the contents of this folder (make sure `pages/` is at the repository root).
2. Import the repo into Vercel (https://vercel.com/) and deploy.
3. In Vercel project settings -> Environment Variables, add:
   - `OPENAI_API_KEY` = your OpenAI API key
4. Redeploy and open your site — ask CadGPT a question!

## Example prompts
- "Create parametric propeller parameters for a 10-inch drone."
- "FEA mesh strategy for a cantilever shaft under combined bending and torsion."
