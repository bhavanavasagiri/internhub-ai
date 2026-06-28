import {
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar,
  } from "recharts";
  
  export default function SkillsChart() {
    const data = [
      {
        skill: "React",
        value: 80,
      },
      {
        skill: "JavaScript",
        value: 75,
      },
      {
        skill: "CSS",
        value: 90,
      },
      {
        skill: "TypeScript",
        value: 40,
      },
      {
        skill: "DSA",
        value: 35,
      },
    ];
  
    return (
      <div className="bg-slate-900 rounded-3xl p-6 mt-10">
  
        <RadarChart
          width={500}
          height={350}
          data={data}
        >
          <PolarGrid />
          <PolarAngleAxis
            dataKey="skill"
          />
          <Radar
            dataKey="value"
          />
        </RadarChart>
      </div>
    );
  }