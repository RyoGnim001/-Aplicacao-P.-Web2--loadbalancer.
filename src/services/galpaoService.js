import BASE_URL from './api';

 const galpaoService = {
   // Função para buscar todos os galpões (GET)
   async listar() {
     
       const response = await fetch(`${BASE_URL}/galpoes`); //O await esta sendo usado para esperar a operação assincrona terminar antes de continuar
       //Ele espera o promisse/Promessa. A requisição e enviada para o servido e o await espera a resposta do servidor
       if (!response.ok) throw new Error('Erro ao buscar galpões');
       return await response.json(); // Converte a resposta para JSON
       
      },
   
      // Função para cadastrar um novo galpão (POST)
      async cadastrar(novoGalpao) { 
        
          const response = await fetch(`${BASE_URL}/galpoes`, { // Está ocorrendo o mesmo processo que no await anterior. 
            method: 'POST',
            headers: {
              'Content-Type': 'application/json', // Obrigatório para enviar JSON
            },
            body: JSON.stringify(novoGalpao), // Transforma o objeto JS em texto JSON
          });
   
          if (!response.ok) throw new Error('Erro ao cadastrar galpão');
          return await response.json();
        
      }
    };
   
    export default galpaoService;
