import PageHeader from '../components/PageHeader';
import ProjectSimulation from '../components/ProjectSimulation';

export default function ProjectSimulationPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Academic Group Project Prototype"
        title="Group Project Simulation"
        subtitle="Developing a Digital Campus Communication System to Improve Communication Between Students, Faculty, and Administration."
        breadcrumb="Group Project Simulation"
      />

      <ProjectSimulation embedded={false} />
    </div>
  );
}
