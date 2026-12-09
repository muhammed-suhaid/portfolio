// Badge text for project types.
export const typeLabel = (t: 'company' | 'personal' | 'internship') =>
  t === 'company' ? 'Company Project' : t === 'internship' ? 'Internship Project' : 'Personal Project'
