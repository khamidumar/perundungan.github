exports.filterStudentDTO = (data) => {
  if (!data) return null;
  // Strip sensitive scores, categories, severities, labels
  const { score_victim, score_bully, severity_level, category, ...safeData } = data;
  return safeData;
};

exports.filterStudentAssessmentHistory = (histories) => {
  if (!Array.isArray(histories)) return [];
  return histories.map(h => ({
    id: h.id,
    period_name: h.period_name,
    completed_at: h.completed_at,
    status: h.status
  }));
};
