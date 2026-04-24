/**
 * Converte uma string de data no formato DD/MM/YYYY para um objeto Date.
 */
export function parseBrazilianDate(dateStr: string): Date {
  if (!dateStr) return new Date();
  
  // Se já estiver no formato ISO (YYYY-MM-DD)
  if (dateStr.includes('-')) {
    const [year, month, day] = dateStr.split('-');
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  
  // Se estiver no formato brasileiro (DD/MM/YYYY)
  if (dateStr.includes('/')) {
    const [day, month, year] = dateStr.split('/');
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  
  return new Date();
}

/**
 * Retorna as datas de início e fim baseadas no filtro selecionado
 */
export function getDateRange(filterParams: 'Hoje' | '7 dias' | '30 dias' | 'Este Mês') {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  switch (filterParams) {
    case 'Hoje':
      break;
    case '7 dias':
      start.setDate(start.getDate() - 6);
      break;
    case '30 dias':
      start.setDate(start.getDate() - 29);
      break;
    case 'Este Mês':
      start.setDate(1);
      break;
  }
  
  return { start, end };
}

/**
 * Verifica se um objeto Date está dentro de um range específico
 */
export function isWithinRange(date: Date, start: Date, end: Date): boolean {
  return date >= start && date <= end;
}

/**
 * Retorna a lista de dias dentro de um range no formato abreviado (Seg, Ter, etc) ou DD/MM
 */
export function getDaysInRange(start: Date, end: Date, filter: 'Hoje' | '7 dias' | '30 dias' | 'Este Mês'): string[] {
    const days = [];
    const current = new Date(start);
    
    // Para simplificar, se for 'Hoje', só retorna 'Hoje' para o gráfico usar
    if (filter === 'Hoje') {
        return ['Hoje'];
    }

    const formatter = new Intl.DateTimeFormat('pt-BR', { 
        weekday: filter === '7 dias' ? 'short' : undefined,
        day: filter !== '7 dias' ? '2-digit' : undefined,
        month: filter !== '7 dias' ? '2-digit' : undefined,
    });

    while (current <= end) {
        let label = formatter.format(current);
        // Capitaliza a primeira letra do dia da semana
        if(filter === '7 dias') {
           label = label.charAt(0).toUpperCase() + label.slice(1).replace('.', '');
        }
        days.push(label);
        current.setDate(current.getDate() + 1);
    }
    return days;
}

/**
 * Formata um objeto Date para string no formato chave do gráfico dependendo do filtro
 */
export function formatGraphDateKey(date: Date, filter: 'Hoje' | '7 dias' | '30 dias' | 'Este Mês'): string {
    if (filter === 'Hoje') return 'Hoje';
    
    const formatter = new Intl.DateTimeFormat('pt-BR', { 
        weekday: filter === '7 dias' ? 'short' : undefined,
        day: filter !== '7 dias' ? '2-digit' : undefined,
        month: filter !== '7 dias' ? '2-digit' : undefined,
    });

    let label = formatter.format(date);
    if(filter === '7 dias') {
        label = label.charAt(0).toUpperCase() + label.slice(1).replace('.', '');
    }
    return label;
}
