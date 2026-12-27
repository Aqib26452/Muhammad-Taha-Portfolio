import Timeline from "./Timeline";
import { experience } from "../app/data";

export default function Experience() {
  return (
    <Timeline title="Experience" items={experience} />
  );
}
