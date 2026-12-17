const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
    });
  } catch {
    throw new Error('Impossible de contacter le serveur. Vérifiez que le backend NestJS est démarré.');
  }
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message?.toString() || `Erreur HTTP ${response.status}`);
  return data;
}
export const getStages = () => request('/stages');
export const getStageById = (id) => request(`/stages/${id}`);
export const getStagesByCity = (ville) => request(`/stages/ville/${encodeURIComponent(ville)}`);
export const createStage = (stage) => request('/stages', { method: 'POST', body: JSON.stringify(stage) });
export const updateStage = (id, stage) => request(`/stages/${id}`, { method: 'PATCH', body: JSON.stringify(stage) });
export const deleteStage = (id) => request(`/stages/${id}`, { method: 'DELETE' });
