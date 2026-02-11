import http from './http'

export const servicesApi = {
  list() { return http.request('/api/services') },
  create(item) { return http.request('/api/services', { method: 'POST', body: JSON.stringify(item), headers: { 'Content-Type': 'application/json' } }) },
  update(id, patch) { return http.request(`/api/services/${id}`, { method: 'PUT', body: JSON.stringify(patch), headers: { 'Content-Type': 'application/json' } }) },
  remove(id) { return http.request(`/api/services/${id}`, { method: 'DELETE' }) }
}






export const coursesApi = {
  list() { return http.request('/api/courses') },
  create(item) { return http.request('/api/courses', { method: 'POST', body: JSON.stringify(item), headers: { 'Content-Type': 'application/json' } }) },
  update(id, patch) { return http.request(`/api/courses/${id}`, { method: 'PUT', body: JSON.stringify(patch), headers: { 'Content-Type': 'application/json' } }) },
  remove(id) { return http.request(`/api/courses/${id}`, { method: 'DELETE' }) }
}

export const teamApi = {
  list() { return http.request('/api/team') },
  create(item) { return http.request('/api/team', { method: 'POST', body: JSON.stringify(item), headers: { 'Content-Type': 'application/json' } }) },
  update(id, patch) { return http.request(`/api/team/${id}`, { method: 'PUT', body: JSON.stringify(patch), headers: { 'Content-Type': 'application/json' } }) },
  remove(id) { return http.request(`/api/team/${id}`, { method: 'DELETE' }) }
}

export const beginnersApi = {
  list() { return http.request('/api/beginners') },
  create(item) { return http.request('/api/beginners', { method: 'POST', body: JSON.stringify(item), headers: { 'Content-Type': 'application/json' } }) },
  update(id, patch) { return http.request(`/api/beginners/${id}`, { method: 'PUT', body: JSON.stringify(patch), headers: { 'Content-Type': 'application/json' } }) },
  remove(id) { return http.request(`/api/beginners/${id}`, { method: 'DELETE' }) }
}

export default { servicesApi, coursesApi, teamApi, beginnersApi }
