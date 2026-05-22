/**
 * Configuração de ambiente — URL base da API Django.
 * Todos os services montam endpoints a partir de apiUrl (ex.: /restaurants/).
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api',
};
