export async function POST(req: Request) {
  const body = await req.json();

  const { resume, jobDescription } = body;

  return Response.json({
    result: `
ATS Match Score: 84%

Missing Keywords:
- Power BI
- Forecasting
- Stakeholder Management

Strengths:
- Strong SQL and Excel skills
- Relevant commercial analysis experience
- Good analytical background

Weaknesses:
- Limited quantified achievements
- Could improve project descriptions

Recommendations:
- Add measurable business outcomes
- Include KPI reporting examples
- Mention dashboard tools and forecasting experience
- Tailor skills section more closely to the job description
    `,
  });
}