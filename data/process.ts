// SAMPLE COPY — replace with client-approved process copy before launch.
export interface ProcessStep {
  index: string
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'Inquiry & Site Assessment',
    description: 'Share your facility requirements; our engineers assess site conditions and compliance needs. [Sample copy]'
  },
  {
    index: '02',
    title: 'Design & Engineering',
    description: 'We draft layouts, airflow models and material specs tailored to your classification and process. [Sample copy]'
  },
  {
    index: '03',
    title: 'Fabrication & Quality Checks',
    description: 'Components are manufactured in-house under documented QA protocols before dispatch. [Sample copy]'
  },
  {
    index: '04',
    title: 'Installation & Commissioning',
    description: 'On-site installation by trained crews, followed by system commissioning and validation support. [Sample copy]'
  },
  {
    index: '05',
    title: 'After-Sales & Maintenance',
    description: 'Scheduled maintenance, spare parts and rapid-response service keep your facility running. [Sample copy]'
  }
]
