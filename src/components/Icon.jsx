import { Code2, LayoutTemplate, Server, Database, BarChart3, Palette, Cloud, HeartPulse, Leaf, Cpu, Globe, Trophy, Medal, Flag, Award, Mic } from "lucide-react";
const map = { code: Code2, layout: LayoutTemplate, server: Server, db: Database, chart: BarChart3, palette: Palette, cloud: Cloud, heart: HeartPulse, leaf: Leaf, cpu: Cpu, globe: Globe, trophy: Trophy, medal: Medal, flag: Flag, award: Award, mic: Mic };
export default function Icon({ name, size = 22 }) {
  const C = map[name] || Code2;
  return <C size={size} aria-hidden="true" />;
}
