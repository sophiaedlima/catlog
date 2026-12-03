# Roteiro de testes funcionais

Execução de 04/11/2026, com reteste em 09/11/2026, feita com apoio de IA (Claude Code), que digitou e tocou na tela por comandos do Android. A equipe deve repetir o roteiro por conta própria antes da N2, e o resultado desta execução precisa constar na declaração de uso de IA do relatório final.

**Ambiente:** APK release no emulador Pixel 8 (Android 17), API no perfil `dev` com os dados de teste, ligada ao emulador por `adb reverse`. Em 26/11 o APK também foi usado em um celular Android físico, ligado à API pela internet (veja "Teste em celular físico"). Senha das contas de teste: valor de `CATLOG_SENHA_TESTE`.

**Ainda não testado:** escolha de foto da galeria, cadastro de conta pela tela, edição e exclusão de cuidados de saúde pela tela, Cloudinary, sessões de usabilidade com 5 usuários externos.

## Aplicativo

| ID | Perfil | Passos | Resultado esperado | Resultado obtido |
|----|--------|--------|--------------------|------------------|
| CT01 | Tutor | Entrar com a senha errada | Mensagem de erro, continua na tela de login | Conforme esperado |
| CT02 | Tutor | Entrar com cleide@email.com | Abre o Início com alertas de saúde, próxima visita e visita anterior | Conforme esperado |
| CT03 | Tutor | Gatos > Cadastrar gato > Salvar sem nome | Mensagem "Informe o nome do gato." | Conforme esperado |
| CT04 | Tutor | Cadastrar gato com foto tirada pela câmera | Pede permissão da câmera, salva e mostra o gato na lista com a foto | Falhou na 1ª execução (D01), conforme esperado após a correção |
| CT05 | Tutor | Excluir gato | Pede confirmação e remove da lista | Conforme esperado |
| CT06 | Tutor | Perfil do gato > Carteira de saúde | Itens com situação Vencido, A vencer e Em dia | Conforme esperado |
| CT07 | Tutor | Carteira > Peso > registrar 3,5 kg (anterior 4,05 kg) | Alerta de variação de 13,6% (RN07) e gráfico atualizado | Conforme esperado |
| CT08 | Tutor | Perfil > Adicionar endereço > CEP 74230-010 | Rua, bairro e cidade preenchidos pelo ViaCEP; endereço salvo | Conforme esperado |
| CT09 | Tutor | Cuidadores > filtros de distância e ordem por nome | Lista muda conforme o filtro e a ordem | Conforme esperado |
| CT10 | Tutor | Solicitar visita para Hemily, gato Frida, 60 min | Visita criada com situação Solicitada | Conforme esperado |
| CT11 | Tutor | Cancelar visita sem motivo e depois com motivo | Sem motivo: mensagem de erro. Com motivo: situação Cancelada e motivo exibido | Conforme esperado |
| CT12 | Cuidador | Entrar com felipe@email.com | Agenda com resumo do mês, filtros e visitas | Conforme esperado |
| CT13 | Cuidador | Abrir pedido e aceitar | Situação Confirmada e dados de saúde do gato liberados (RN08) | Conforme esperado |
| CT14 | Cuidador | Iniciar visita > Fazer check-in no endereço (GPS simulado) | Pede permissão de localização; situação Em andamento (RN03) | Conforme esperado |
| CT15 | Cuidador | Lista de tarefas e foto pendentes | Botão Concluir bloqueado, com a lista do que falta (RN05) | Conforme esperado |
| CT16 | Cuidador | Concluir visita com tarefas e 1 foto | Relatório enviado e visita Concluída | Falhou na 1ª execução (D01): relatório ficou na fila e foi enviado sozinho depois da correção |
| CT17 | Cuidador | Modo avião e navegar pela agenda e pelo perfil | Aviso de sem conexão e últimos dados salvos | Conforme esperado |
| CT18 | Tutor | Abrir a visita concluída | Relatório com tarefas, observação e foto | Conforme esperado |
| CT19 | Tutor | Aceite, check-in e conclusão feitos pelo cuidador | Notificações no celular do tutor | Conforme esperado |
| CT20 | Cuidador | Sem conexão com a API: check-in, tarefas, foto e Concluir; depois a conexão volta | Check-in e relatório ficam na fila ("2 envios aguardando") e a agenda mostra "Aguardando envio". Quando a conexão volta, tudo é enviado e a agenda se atualiza sozinha | Conforme esperado (reteste de 09/11) |

## API

Roteiro automatizado de 61 verificações pela rede, cobrindo contas, endereços com Nominatim, gatos, fotos, saúde, peso, busca de cuidadores, visitas e as regras RN01 a RN08: 61 de 61 conforme esperado. Os testes automáticos do projeto (`./mvnw test`) passaram: 13 de 13.

## Defeitos encontrados

| ID | Severidade | Descrição | Situação |
|----|------------|-----------|----------|
| D01 | Alta | Envio de fotos falhava com "Sem conexão com o servidor": o fetch do Expo 58 não aceita o formato `{ uri }` no FormData | Corrigido: o arquivo vai como `File` do expo-file-system |
| D02 | Média | Depois de enviar a fila sem internet, a tela continuava com os dados antigos até puxar para atualizar | Corrigido e retestado em 09/11 (CT20): as telas recarregam quando a fila diminui |
| D03 | Baixa | Início do tutor dizia "1 visita marcada" mesmo com mais visitas | Corrigido e retestado em 09/11: "A próxima visita já está marcada." |
| D04 | Baixa | Aviso de conexão dizia "últimos dados salvos" até na tela de login | Corrigido: texto neutro |
| D05 | Baixa | Telefone sem máscara no detalhe da visita | Corrigido |
| D06 | Baixa | Leitor de tela lia "1 visitas concluídas" na agenda do cuidador | Corrigido |
| D07 | Baixa | Texto de apresentação desalinhado na tela de login | Corrigido e conferido na tela em 09/11 |
| D08 | Baixa | A primeira requisição depois de a API ligar pode passar de 15 segundos no emulador e mostrar "sem conexão" | Sem correção: ocorre só com a API recém-iniciada; tentar de novo resolve |
| D09 | Média | Ao editar um cuidado de saúde dava para trocar o tipo (vacina, vermífugo, remédio): o mesmo item parecia ser três coisas diferentes e podia ser salvo com o tipo errado | Corrigido: na edição o tipo aparece só como texto; os botões de tipo ficam no cadastro novo |
| D10 | Baixa | O exemplo em cinza do campo Instruções era de remédio ("Todos os dias às 8h...") até em vacina e vermífugo, e parecia já preenchido | Corrigido: exemplos começam com "Ex.:" e mudam conforme o tipo |
| D11 | Média | No celular físico (Android 15 ou mais novo) os nomes das abas apareciam cortados e o último botão das telas (Salvar, Excluir, Cancelar visita) ficava atrás da barra de navegação do Android | Corrigido: abas mais altas com rótulo que se ajusta, e folga embaixo das telas fora das abas |
| D12 | Alta | No celular físico, ao abrir Solicitar visita aparecia "Error code 5: database is locked": duas buscas gravavam no banco local ao mesmo tempo e uma delas abria uma segunda conexão | Corrigido: uma conexão só, transações uma de cada vez, espera de até 5 s se o banco estiver ocupado e, se a cópia local falhar, a tela mostra os dados da API |
| D13 | Média | Sessão de usabilidade (P2, tarefa T4): no cadastro de gato, os botões "Tirar foto" e "Escolher da galeria" aparecem sem rótulo e sem indicar que a foto é opcional, enquanto os outros campos opcionais trazem "(opcional)". O participante perguntou se precisava colocar foto e como escolher a que queria. Heurísticas de Nielsen: consistência e padrões; ajuda e documentação | Corrigido em 02/12: rótulo "Foto (opcional)", texto explicando as duas formas de pegar a foto e dicas para o leitor de tela nos botões. Falta conferir na tela do emulador |

**Atenção para repetir o CT20 no emulador:** o modo avião não corta a API quando ela chega pelo `adb reverse`, porque o tráfego passa pelo cabo virtual do adb. Para simular a falta de conexão, ligue o modo avião e rode `adb kill-server` e depois `adb start-server`, sem refazer o `adb reverse`. Para a conexão voltar, rode `adb reverse tcp:8080 tcp:8080` e desligue o modo avião.

## Teste em celular físico

**26/11/2026**, celular Android físico, APK release ligado à API pela internet (túnel da Cloudflare). Fluxos conferidos com prints na pasta `docs/prints-celular`: login, Início com alertas de saúde (RN04), lista de gatos, perfil do gato, carteira de saúde, edição de cuidado, registro de peso com gráfico (RN07), agenda e perfil do cuidador e detalhe da visita com o ciclo de situações (RN06). Outra integrante cadastrou um gato com foto pelo próprio celular, e a foto chegou à API. Defeitos encontrados: D09, D10 e D11.
