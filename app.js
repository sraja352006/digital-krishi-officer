// Global State, Translations, and REST API Location Data Manager
let supabaseClient = null;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Fetch Supabase Configuration and Initialize Client
    fetch('/api/config')
        .then(res => res.json())
        .then(config => {
            if (config.supabaseUrl && config.supabaseKey && window.supabase) {
                supabaseClient = window.supabase.createClient(config.supabaseUrl, config.supabaseKey);
                console.log("Supabase Client initialized on the frontend.");
            }
        })
        .catch(err => console.log("Frontend Supabase Init Warning:", err));

    // ----------------------------------------------------
    // 1. GLOBAL LANGUAGES & TRANSLATIONS DICTIONARY (i18n)
    // ----------------------------------------------------
    const translations = {
        en: {
            sidebar_subtitle: 'DIGITAL AGRI-ADVISORY',
            nav_farmer: 'Farmer Portal',
            nav_officer: 'Officer Dashboard',
            nav_architecture: 'System Architecture',
            nav_kb: 'Knowledge Base',
            btn_dark_mode: 'Toggle Dark Mode',
            status_online: 'AI Advisory Core Online',
            view_farmer_title: 'Farmer Advisory Portal',
            label_language: 'Language:',
            label_country: 'Country:',
            label_location: 'Location:',
            label_season: 'Season:',
            season_wet: 'Kharif (Monsoon/Wet)',
            season_dry: 'Rabi (Winter/Dry)',
            season_summer: 'Zaid (Summer)',
            card_submit_inquiry: 'Submit Inquiry',
            desc_input_method: 'Select an input method to query the Krishi Officer:',
            method_text: 'Text Query',
            desc_text: 'Describe symptoms or ask crop questions.',
            placeholder_text: 'e.g., Yellow spots on tomato leaves...',
            suggestions_label: 'Suggestions:',
            sugg_tomato: 'Tomato leaves turning yellow',
            sugg_rice: 'Rice leaf spots',
            method_voice: 'Voice Query',
            desc_voice: 'Ask in agricultural regional speech.',
            voice_status_ready: 'Click mic to record or simulate',
            voice_status_listening: 'Listening... Speak now.',
            voice_status_success: 'Voice input transcribed!',
            voice_status_error: 'Microphone failed. Try writing queries.',
            method_image: 'Crop Image Upload',
            desc_image: 'Upload leaf photos for disease detection.',
            prompt_upload: 'Click to browse leaf photo',
            prompt_sample: 'Or Click Sample Leaf to Test:',
            crop_tomato: 'Tomato Leaf',
            crop_rice: 'Rice Leaf',
            crop_potato: 'Potato Leaf',
            history_label: 'Query History',
            btn_clear: 'Clear',
            history_empty: 'No query history yet.',
            process_title: 'Central AI Advisory Core Processing...',
            process_step_1: 'Querying Agriculture Knowledge Base & loading models...',
            process_step_2: 'Running CNN Disease Classification Model...',
            process_step_3: 'Querying Gemini LLM Knowledge Engine...',
            process_step_4: 'Fetching regional Weather APIs...',
            process_step_5: 'Running Context-Aware Decision Engine heuristics...',
            confidence_low: 'AI Confidence Low',
            escalated_subtext: 'Query escalated to human Agriculture Officer for expert review.',
            btn_view_dashboard: 'View Dashboard',
            card_diagnosis: 'Disease Diagnosis',
            diag_healthy: 'Healthy / No query submitted',
            diag_desc: 'No crop disease diagnosed yet. Submit an image or describe symptoms.',
            card_pesticide: 'Pesticide Recommendation',
            val_na: 'Not applicable',
            pesticide_desc: 'Submit crop query to view pesticide types, spray intervals, and ecological warnings.',
            card_fertilizer: 'Fertilizer Advice',
            fertilizer_desc: 'Nutrient adjustment schedule based on crop type and current soil factor.',
            card_irrigation: 'Irrigation Suggestions',
            irrigation_desc: 'Watering quantity and schedules optimized according to weather data.',
            card_weather: 'Weather Alerts',
            weather_no_alert: 'No active weather warnings',
            weather_desc: 'Select location and season to load current weather parameters.',
            card_scheme: 'Government Scheme Guidance',
            scheme_none: 'None available',
            scheme_desc: 'Subsidies, scheme links, and insurance options for this crop type.',
            card_feedback: 'Advisory Quality Feedback',
            feedback_desc: 'Help us train the Decision Engine. Was this recommendation accurate?',
            btn_feedback_yes: 'Yes, highly helpful',
            btn_feedback_no: 'No, inaccurate',
            feedback_comment_placeholder: 'Optional comments to save in learning engine...',
            btn_submit: 'Submit',
            officer_escalated_cases: 'Escalated Queries',
            officer_no_cases: 'No pending escalated queries.',
            officer_no_ticket_title: 'No Ticket Selected',
            officer_no_ticket_desc: 'Select an escalated case from the left list to review and prescribe advisory.',
            officer_status_pending: 'PENDING EXPERT REVIEW',
            officer_query_details: 'Farmer Query Source / Query Details',
            officer_uploaded_photo: 'Uploaded Leaf Photo',
            officer_draft_title: 'AI Engine Draft Output',
            officer_label_diagnosis: 'Expert Diagnosis Override',
            officer_label_pesticide: 'Expert Pesticide Prescription',
            officer_label_fertilizer: 'Expert Fertilizer Advice',
            officer_label_irrigation: 'Expert Irrigation Suggestions',
            officer_label_guidance: 'Personal Message / Detailed Guidance',
            officer_notes_placeholder: 'Write personal instructions for the farmer...',
            btn_officer_reset: 'Reset to AI Draft',
            btn_officer_submit: 'Submit Expert Response',
            arch_title: 'System Architecture Map',
            arch_subtitle: 'Interactive Component Inspector',
            status_ready: 'Ready',
            status_standby: 'Standby',
            arch_instruction_1: 'Click on any component or database icon in the diagram to inspect its specifications, database schemas, or API endpoints in real time.',
            arch_instruction_2: 'Data flows dynamically from left to right as you trigger farmer queries.',
            metrics_header: 'Live Metrics',
            db_tab_knowledge: 'Agriculture Knowledge Database',
            db_tab_schemes: 'Government Schemes',
            db_tab_logs: 'Live Query Logs',
            db_add_title: 'Add Database Record',
            btn_close: 'Close',
            toast_scan_complete: 'Leaf Scan Complete! Analyzing CNN Bounding Boxes...',
            toast_ai_complete: 'AI Advisory completed successfully!',
            toast_escalated: 'AI confidence low! Request escalated to Agriculture Officer.',
            toast_feedback: 'Feedback stored! Re-training decision weights in Learning Engine...',
            toast_prompt_save: 'Gemini System Prompt updated!',
            toast_ticket_submit: 'Expert Response submitted for Ticket!',
            toast_db_add: 'New record added to database successfully!',
            login_subtitle: 'Secure Sign-In for Krishi Officer Core',
            btn_google_signin: 'Sign in with Google',
            login_footer: 'Protected by Google Identity & Supabase database',
            btn_logout: 'Logout'
        },
        es: {
            sidebar_subtitle: 'AGROASESORAMIENTO DIGITAL',
            nav_farmer: 'Portal de Agricultores',
            nav_officer: 'Panel de Oficiales',
            nav_architecture: 'Arquitectura del Sistema',
            nav_kb: 'Base de Conocimiento',
            btn_dark_mode: 'Modo Oscuro',
            status_online: 'Núcleo de Asesoramiento Activo',
            view_farmer_title: 'Portal de Asesoramiento Agrícola',
            label_language: 'Idioma:',
            label_country: 'País:',
            label_location: 'Ubicación:',
            label_season: 'Temporada:',
            season_wet: 'Húmeda (Monzón/Lluvia)',
            season_dry: 'Seca (Invierno/Seco)',
            season_summer: 'Verano (Estival)',
            card_submit_inquiry: 'Enviar Consulta',
            desc_input_method: 'Seleccione un método de entrada para consultar al Oficial Krishi:',
            method_text: 'Consulta de Texto',
            desc_text: 'Describa síntomas o haga preguntas sobre cultivos.',
            placeholder_text: 'ej. Manchas amarillas en hojas de tomate...',
            suggestions_label: 'Sugerencias:',
            sugg_tomato: 'Hojas de tomate amarillentas',
            sugg_rice: 'Manchas foliares en el arroz',
            method_voice: 'Consulta de Voz',
            desc_voice: 'Consulte mediante habla agrícola regional.',
            voice_status_ready: 'Pulse el micrófono para grabar o simular',
            voice_status_listening: 'Escuchando... Hable ahora.',
            voice_status_success: '¡Consulta de voz transcrita con éxito!',
            voice_status_error: 'Fallo de micrófono. Intente escribir.',
            method_image: 'Subir Imagen de Cultivo',
            desc_image: 'Suba fotos de hojas para detección de enfermedades.',
            prompt_upload: 'Haga clic para examinar foto de hoja',
            prompt_sample: 'O haga clic en una hoja de muestra:',
            crop_tomato: 'Hoja de Tomate',
            crop_rice: 'Hoja de Arroz',
            crop_potato: 'Hoja de Patata',
            history_label: 'Historial de Consultas',
            btn_clear: 'Borrar',
            history_empty: 'Aún no hay historial de consultas.',
            process_title: 'Procesando en Núcleo de IA...',
            process_step_1: 'Consultando base de conocimiento y cargando modelos...',
            process_step_2: 'Ejecutando modelo de clasificación de enfermedades CNN...',
            process_step_3: 'Consultando motor de conocimiento Gemini LLM...',
            process_step_4: 'Obteniendo APIs de clima regionales...',
            process_step_5: 'Ejecutando heurísticas del motor de decisión sensible al contexto...',
            confidence_low: 'Confianza de IA Baja',
            escalated_subtext: 'Consulta derivada a un Oficial Agrícola humano para revisión experta.',
            btn_view_dashboard: 'Ver Panel',
            card_diagnosis: 'Diagnóstico de Enfermedades',
            diag_healthy: 'Sano / Sin consultas enviadas',
            diag_desc: 'No se ha diagnosticado ninguna enfermedad. Suba una imagen o describa los síntomas.',
            card_pesticide: 'Recomendación de Pesticidas',
            val_na: 'No aplicable',
            pesticide_desc: 'Envíe una consulta para ver tipos de pesticidas, intervalos de pulverización y advertencias ecológicas.',
            card_fertilizer: 'Consejo de Fertilizantes',
            fertilizer_desc: 'Calendario de ajuste de nutrientes según el tipo de cultivo y factores del suelo.',
            card_irrigation: 'Sugerencias de Riego',
            irrigation_desc: 'Volumen y frecuencias de riego optimizados de acuerdo con datos meteorológicos.',
            card_weather: 'Alertas Climáticas',
            weather_no_alert: 'Sin alertas climáticas activas',
            weather_desc: 'Seleccione país y temporada para cargar variables climáticas locales.',
            card_scheme: 'Orientación de Programas Gubernamentales',
            scheme_none: 'Ninguno disponible',
            scheme_desc: 'Subsidios, enlaces a programas y opciones de seguros para este cultivo.',
            card_feedback: 'Comentarios de Calidad',
            feedback_desc: 'Ayúdenos a entrenar el motor de decisión. ¿Fue precisa esta recomendación?',
            btn_feedback_yes: 'Sí, muy útil',
            btn_feedback_no: 'No, inexacta',
            feedback_comment_placeholder: 'Comentarios opcionales para guardar en el motor de aprendizaje...',
            btn_submit: 'Enviar',
            officer_escalated_cases: 'Consultas Derivadas',
            officer_no_cases: 'No hay consultas pendientes de revisión.',
            officer_no_ticket_title: 'Ningún caso seleccionado',
            officer_no_ticket_desc: 'Seleccione un caso derivado de la lista para prescribir asesoramiento.',
            officer_status_pending: 'PENDIENTE DE REVISIÓN EXPERTA',
            officer_query_details: 'Detalles del Caso / Consulta del Agricultor',
            officer_uploaded_photo: 'Foto de Hoja Subida',
            officer_draft_title: 'Borrador del Motor de IA',
            officer_label_diagnosis: 'Anular Diagnóstico Experto',
            officer_label_pesticide: 'Prescripción de Pesticida Experta',
            officer_label_fertilizer: 'Consejo de Fertilizante Experto',
            officer_label_irrigation: 'Sugerencia de Riego Experto',
            officer_label_guidance: 'Mensaje Personal / Instrucción Detallada',
            officer_notes_placeholder: 'Escriba instrucciones personales para el agricultor...',
            btn_officer_reset: 'Restablecer a Borrador',
            btn_officer_submit: 'Enviar Respuesta Experta',
            arch_title: 'Mapa de Arquitectura',
            arch_subtitle: 'Inspector Interactivo de Componentes',
            status_ready: 'Listo',
            status_standby: 'En Espera',
            arch_instruction_1: 'Haga clic en cualquier componente o base de datos en el diagrama para inspeccionar especificaciones u hojas de registro.',
            arch_instruction_2: 'Los flujos de datos se animan dinámicamente de izquierda a derecha durante las consultas.',
            metrics_header: 'Métricas en Vivo',
            db_tab_knowledge: 'Base de Datos de Fitopatología',
            db_tab_schemes: 'Programas y Subsidios',
            db_tab_logs: 'Historial de Registros',
            db_add_title: 'Añadir Registro a Base de Datos',
            btn_close: 'Cerrar',
            toast_scan_complete: '¡Escaneo completo! Analizando áreas foliares...',
            toast_ai_complete: '¡Asesoramiento completado con éxito!',
            toast_escalated: '¡Confianza baja! Consulta derivada a Oficial Técnico.',
            toast_feedback: '¡Comentario guardado! Ajustando pesos en motor de aprendizaje...',
            toast_prompt_save: '¡Instrucción de sistema Gemini actualizada!',
            toast_ticket_submit: '¡Respuesta de experto enviada para el ticket!',
            toast_db_add: '¡Registro añadido con éxito a la base de datos!',
            login_subtitle: 'Inicio de sesion seguro para Krishi Officer Core',
            btn_google_signin: 'Iniciar sesion con Google',
            login_footer: 'Protegido por Google Identity y la base de datos Supabase',
            btn_logout: 'Cerrar sesion'
        },
        pt: {
            sidebar_subtitle: 'AGROACONSELHAMENTO DIGITAL',
            nav_farmer: 'Portal do Agricultor',
            nav_officer: 'Painel de Oficiais',
            nav_architecture: 'Arquitetura do Sistema',
            nav_kb: 'Base de Conhecimento',
            btn_dark_mode: 'Alternar Modo Escuro',
            status_online: 'Núcleo de IA Online',
            view_farmer_title: 'Portal de Aconselhamento Agrícola',
            label_language: 'Idioma:',
            label_country: 'País:',
            label_location: 'Localização:',
            label_season: 'Estação:',
            season_wet: 'Kharif (Monção/Úmido)',
            season_dry: 'Rabi (Inverno/Seco)',
            season_summer: 'Zaid (Verão)',
            card_submit_inquiry: 'Enviar Consulta',
            desc_input_method: 'Selecione um método para consultar o Oficial Krishi:',
            method_text: 'Consulta de Texto',
            desc_text: 'Descreva os sintomas ou tire dúvidas sobre culturas.',
            placeholder_text: 'ex: Manchas amarelas nas folhas de tomate...',
            suggestions_label: 'Sugestões:',
            sugg_tomato: 'Folhas de tomate amarelando',
            sugg_rice: 'Manchas nas folhas de arroz',
            method_voice: 'Consulta de Voz',
            desc_voice: 'Pergunte usando fala agrícola regional.',
            voice_status_ready: 'Pressione o microfone para gravar ou simular',
            voice_status_listening: 'Ouvindo... Fale agora.',
            voice_status_success: 'Entrada de voz transcrita com sucesso!',
            voice_status_error: 'Falha no microfone. Tente digitar.',
            method_image: 'Enviar Imagem da Cultura',
            desc_image: 'Envie fotos de folhas para detecção de doenças.',
            prompt_upload: 'Clique para selecionar foto da folha',
            prompt_sample: 'Ou clique em uma folha de amostra:',
            crop_tomato: 'Folha de Tomate',
            crop_rice: 'Folha de Arroz',
            crop_potato: 'Folha de Batata',
            history_label: 'Histórico de Consultas',
            btn_clear: 'Limpar',
            history_empty: 'Nenhum histórico de consultas ainda.',
            process_title: 'Processando no Núcleo de IA...',
            process_step_1: 'Consultando base de conhecimento e carregando modelos...',
            process_step_2: 'Executando modelo de classificação de doenças CNN...',
            process_step_3: 'Consultando motor de conhecimento Gemini LLM...',
            process_step_4: 'Buscando APIs meteorológicas locais...',
            process_step_5: 'Executando heurísticas do motor de decisão sensível ao contexto...',
            confidence_low: 'Confiança da IA Baixa',
            escalated_subtext: 'Consulta encaminhada para um Oficial Agrícola humano para revisão.',
            btn_view_dashboard: 'Ver Painel',
            card_diagnosis: 'Diagnóstico de Doença',
            diag_healthy: 'Saudável / Nenhuma consulta',
            diag_desc: 'Nenhuma doença diagnosticada. Envie uma imagem ou descreva os sintomas.',
            card_pesticide: 'Recomendação de Pesticida',
            val_na: 'Não aplicável',
            pesticide_desc: 'Envie uma consulta para visualizar defensivos, intervalos e alertas ecológicos.',
            card_fertilizer: 'Conselhos sobre Fertilizantes',
            fertilizer_desc: 'Cronograma de dosagem de nutrientes com base no cultivo e fatores de solo.',
            card_irrigation: 'Sugestões de Irrigação',
            irrigation_desc: 'Quantidade de água e cronogramas otimizados conforme o clima.',
            card_weather: 'Alertas de Clima',
            weather_no_alert: 'Sem alertas climáticos ativos',
            weather_desc: 'Selecione país e estação para carregar parâmetros de clima local.',
            card_scheme: 'Diretrizes Governamentais e Programas',
            scheme_none: 'Nenhum disponível',
            scheme_desc: 'Subsídios, links para programas e opções de seguro para este cultivo.',
            card_feedback: 'Feedback de Qualidade',
            feedback_desc: 'Ajude-nos a treinar o motor de decisão. O conselho foi útil?',
            btn_feedback_yes: 'Sim, muito útil',
            btn_feedback_no: 'Não, impreciso',
            feedback_comment_placeholder: 'Comentários opcionais para salvar no motor de aprendizagem...',
            btn_submit: 'Enviar',
            officer_escalated_cases: 'Consultas Encaminhadas',
            officer_no_cases: 'Nenhuma consulta pendente de revisão.',
            officer_no_ticket_title: 'Nenhum Caso Selecionado',
            officer_no_ticket_desc: 'Selecione um caso encaminhado na lista para prescrever orientações.',
            officer_status_pending: 'PENDIENTE DE REVISÃO EXPERTA',
            officer_query_details: 'Detalhes da Consulta do Agricultor',
            officer_uploaded_photo: 'Foto da Folha Enviada',
            officer_draft_title: 'Rascunho gerado pela IA',
            officer_label_diagnosis: 'Sobrescrever Diagnóstico do Especialista',
            officer_label_pesticide: 'Prescrição de Defensivos pelo Especialista',
            officer_label_fertilizer: 'Conselho de Fertilizantes pelo Especialista',
            officer_label_irrigation: 'Sugestão de Irrigação pelo Especialista',
            officer_label_guidance: 'Mensagem Pessoal / Instrução Detalhada',
            officer_notes_placeholder: 'Escreva orientações personalizadas para o agricultor...',
            btn_officer_reset: 'Restaurar Rascunho',
            btn_officer_submit: 'Enviar Resposta do Especialista',
            arch_title: 'Mapa de Arquitetura',
            arch_subtitle: 'Inspetor Interativo de Componentes',
            status_ready: 'Pronto',
            status_standby: 'Em espera',
            arch_instruction_1: 'Clique em qualquer componente ou banco de dados no diagrama para inspecionar parâmetros em tempo real.',
            arch_instruction_2: 'Os fluxos de dados são animados de esquerda a direita conforme novas consultas ocorrem.',
            metrics_header: 'Métricas em Tempo Real',
            db_tab_knowledge: 'Base de Dados de Fitossanidade',
            db_tab_schemes: 'Programas de Apoio Agrícola',
            db_tab_logs: 'Logs de Consultas',
            db_add_title: 'Inserir Registro no Banco de Dados',
            btn_close: 'Fechar',
            toast_scan_complete: '¡Varredura completa! Analisando imagens CNN...',
            toast_ai_complete: 'Aconselhamento concluído com sucesso!',
            toast_escalated: 'Baixa confiança da IA! Encaminhado ao Engenheiro Agrônomo.',
            toast_feedback: 'Feedback salvo! Atualizando pesos de decisão no motor...',
            toast_prompt_save: 'Instrução do sistema Gemini atualizada!',
            toast_ticket_submit: 'Resposta do especialista enviada com sucesso!',
            toast_db_add: 'Novo registro adicionado ao banco com sucesso!',
            login_subtitle: 'Login seguro para Krishi Officer Core',
            btn_google_signin: 'Entrar com o Google',
            login_footer: 'Protegido pelo Google Identity e banco de dados Supabase',
            btn_logout: 'Sair'
        },
        ja: {
            sidebar_subtitle: 'デジタル農業アドバイザリー',
            nav_farmer: '農家ポータル',
            nav_officer: '指導員ダッシュボード',
            nav_architecture: 'システム構成図',
            nav_kb: 'ナレッジベース',
            btn_dark_mode: 'ダークモード切替',
            status_online: 'AI診断コア稼働中',
            view_farmer_title: 'スマート営農相談窓口',
            label_language: '言語:',
            label_country: '国:',
            label_location: '地域:',
            label_season: '時期:',
            season_wet: '雨季/雨期（カリフ）',
            season_dry: '乾季/冬期（ラビ）',
            season_summer: '夏季（ザイド）',
            card_submit_inquiry: '相談の送信',
            desc_input_method: '相談の入力方法を選択してください:',
            method_text: 'テキスト相談',
            desc_text: '作物の症状を説明するか、質問を入力してください。',
            placeholder_text: '例：トマトの葉に黄色い斑点がある...',
            suggestions_label: '入力例：',
            sugg_tomato: 'トマトの葉が黄色くなる',
            sugg_rice: 'イネの葉に斑点',
            method_voice: '音声相談',
            desc_voice: '地域の音声や対話で相談します。',
            voice_status_ready: 'マイクをクリックして録音またはシミュレート',
            voice_status_listening: '音声を認識しています... 話しかけてください。',
            voice_status_success: '音声を文字に変換しました！',
            voice_status_error: 'マイクエラー。テキスト入力をお試しください。',
            method_image: '病害画像アップロード',
            desc_image: '診断したい葉の写真をアップロードしてください。',
            prompt_upload: 'クリックして画像ファイルを選択',
            prompt_sample: 'またはサンプル葉画像を選択してテスト:',
            crop_tomato: 'トマトの葉',
            crop_rice: 'イネの葉',
            crop_potato: 'ジャガイモの葉',
            history_label: '相談履歴',
            btn_clear: '消去',
            history_empty: '履歴はありません。',
            process_title: 'AI advisory コアで処理中...',
            process_step_1: '病害データベースの照会およびモデルの読み込み...',
            process_step_2: 'CNN病害画像分類モデルを実行中...',
            process_step_3: 'Gemini LLM ナレッジエンジンの照会中...',
            process_step_4: '地域気象情報APIを取得中...',
            process_step_5: 'コンテキスト対応決定エンジンの実行中...',
            confidence_low: 'AI診断の確信度が低レベルです',
            escalated_subtext: '正確な診断のため、専門の農業技術指導員へ自動転送されました。',
            btn_view_dashboard: 'ダッシュボードを見る',
            card_diagnosis: '病害診断結果',
            diag_healthy: '健全 / 相談未送信',
            diag_desc: '現在病害は診断されていません。写真を送信するか症状を入力してください。',
            card_pesticide: '推奨される農薬処方',
            val_na: '該当なし',
            pesticide_desc: '相談を送信すると、農薬の種類、散布間隔、環境配慮情報が表示されます。',
            card_fertilizer: '施肥アドバイス',
            fertilizer_desc: '作物品種や地域の土壌に基づいた肥料量調整スケジュール。',
            card_irrigation: '灌水（水やり）提案',
            irrigation_desc: '地域の天気予報に基づき最適化された水量とスケジュール。',
            card_weather: '気象アラート',
            weather_no_alert: '発令中の注意報はありません',
            weather_desc: '地域と時期を選択してローカル気象パラメータを読み込みます。',
            card_scheme: '国の農業支援・給付金案内',
            scheme_none: '利用可能な支援はありません',
            scheme_desc: 'この作物に関連する補助金、農業保険、申請リンク。',
            card_feedback: '回答品質フィードバック',
            feedback_desc: '回答精度向上にご協力ください。この回答は正確でしたか？',
            btn_feedback_yes: 'はい、非常に役に立った',
            btn_feedback_no: 'いいえ、不正確だった',
            feedback_comment_placeholder: '機械学習エンジンに蓄積するフィードバックを入力...',
            btn_submit: '送信する',
            officer_escalated_cases: '指導員保留案件',
            officer_no_cases: '現在保留中の転送案件はありません。',
            officer_no_ticket_title: '案件が選択されていません',
            officer_no_ticket_desc: '左側のリストから指導員としてレビューする転送案件を選択してください。',
            officer_status_pending: '専門指導員審査待ち',
            officer_query_details: '農家の相談内容・画像詳細',
            officer_uploaded_photo: 'アップロードされた写真',
            officer_draft_title: 'AIの下書き出力内容',
            officer_label_diagnosis: '確定病害名（指導員記入）',
            officer_label_pesticide: '推奨農薬（指導員記入）',
            officer_label_fertilizer: '施肥指導（指導員記入）',
            officer_label_irrigation: '水やり指示（指導員記入）',
            officer_label_guidance: '農家への直接メッセージ・詳細アドバイス',
            officer_notes_placeholder: '農家の方へ向けた栽培管理上の注意を書き込んでください...',
            btn_officer_reset: 'AI案にリセット',
            btn_officer_submit: '指導員の回答を送信する',
            arch_title: 'システム構成マップ',
            arch_subtitle: 'インタラクティブ構成要素インスペクタ',
            status_ready: '正常稼働中',
            status_standby: '待機中',
            arch_instruction_1: '構成要素やデータベースアイコンをクリックすると、ライブパラメータやスキーマを確認できます。',
            arch_instruction_2: 'データ通信の経路は処理に合わせてハイライト表示されます。',
            metrics_header: 'ライブ監視数値',
            db_tab_knowledge: '作物病害診断ナレッジベース',
            db_tab_schemes: '農業補助金・支援金一覧',
            db_tab_logs: '相談ログ一覧',
            db_add_title: 'データベースレコードの追加',
            btn_close: '閉じる',
            toast_scan_complete: 'スキャン完了！病班解析処理を行っています...',
            toast_ai_complete: 'AI診断アドバイスを出力しました！',
            toast_escalated: 'AI診断の信頼性低下のため指導員に起票されました。',
            toast_feedback: '評価を保存しました！決定マトリクスの重みを再学習します...',
            toast_prompt_save: 'Geminiシステムプロンプト設定を保存しました！',
            toast_ticket_submit: '指導員の回答を農家へ送信しました！',
            toast_db_add: '新しいレコードを登録しました！',
            login_subtitle: 'Krishi Officer コア向けの安全なサインイン',
            btn_google_signin: 'Google でサインイン',
            login_footer: 'Google Identity と Supabase データベースによって保護されています',
            btn_logout: 'ログアウト'
        },
        sw: {
            sidebar_subtitle: 'USHAURI WA KILIMO KIDIGITALI',
            nav_farmer: 'Wakala wa Mkulima',
            nav_officer: 'Bodi ya Maafisa',
            nav_architecture: 'Ramani ya Mfumo',
            nav_kb: 'Kanzi ya Maarifa',
            btn_dark_mode: 'Njia ya Usiku',
            status_online: 'Mfumo wa AI Uko Mtandaoni',
            view_farmer_title: 'Lango la Ushauri wa Kilimo',
            label_language: 'Lugha:',
            label_country: 'Nchi:',
            label_location: 'Mahali:',
            label_season: 'Msimu:',
            season_wet: 'Kharif (Msimu wa Mvua)',
            season_dry: 'Rabi (Msimu wa Kiangazi)',
            season_summer: 'Zaid (Msimu wa Joto)',
            card_submit_inquiry: 'Wasilisha Swali',
            desc_input_method: 'Chagua njia ya uingizaji ili kumuuliza Afisa Kilimo:',
            method_text: 'Swali la Maandishi',
            desc_text: 'Eleza dalili za ugonjwa wa mazao yako.',
            placeholder_text: 'mf. Madoa ya manjano kwenye majani ya nyanya...',
            suggestions_label: 'Mifano:',
            sugg_tomato: 'Majani ya nyanya yanageuka manjano',
            sugg_rice: 'Madoa kwenye majani ya mpunga',
            method_voice: 'Swali la Sauti',
            desc_voice: 'Uliza kwa kutumia sauti ya kilimo ya kikanda.',
            voice_status_ready: 'Bonyeza kipaza sauti ili kurekodi au kuiga',
            voice_status_listening: 'Kusikiliza... Zungumza sasa.',
            voice_status_success: 'Sauti imetafsiriwa kwa maandishi!',
            voice_status_error: 'Kipaza sauti kimefeli. Jaribu kuandika.',
            method_image: 'Pakia Picha ya Zao',
            desc_image: 'Pakia picha za majani ili kugundua magonjwa.',
            prompt_upload: 'Bofya ili kutafuta picha ya jani',
            prompt_sample: 'Au Bofya jani la mfano ili kujaribu:',
            crop_tomato: 'Jani la Nyanya',
            crop_rice: 'Jani la Mpunga',
            crop_potato: 'Jani la Viazi',
            history_label: 'Kumbukumbu za Maswali',
            btn_clear: 'Futa',
            history_empty: 'Hakuna kumbukumbu za maswali bado.',
            process_title: 'Kushughulikia Kwenye Kituo cha AI...',
            process_step_1: 'Kutafuta maarifa ya kilimo na kupakia mifumo...',
            process_step_2: 'Kutekeleza mfumo wa CNN kugundua ugonjwa wa jani...',
            process_step_3: 'Kuuliza mfumo wa maarifa wa Gemini LLM...',
            process_step_4: 'Kupata data ya hali ya hewa ya kikanda...',
            process_step_5: 'Kupima uamuzi kulingana na hali halisi ya mkulima...',
            confidence_low: 'Kiwango cha Uhakika wa AI Kiko Chini',
            escalated_subtext: 'Swali limepelekwa kwa Afisa Kilimo kwa ukaguzi wa kina.',
            btn_view_dashboard: 'Angalia Bodi',
            card_diagnosis: 'Utambuzi wa Ugonjwa',
            diag_healthy: 'Afya Njema / Hakuna swali lililowasilishwa',
            diag_desc: 'Hakuna ugonjwa uliogunduliwa bado. Pakia picha au eleza dalili.',
            card_pesticide: 'Ushauri wa Dawa za Wadudu',
            val_na: 'Haitumiki',
            pesticide_desc: 'Wasilisha swali ili kuona aina za dawa, muda wa kunyunyizia, na tahadhari.',
            card_fertilizer: 'Ushauri wa Mbolea',
            fertilizer_desc: 'Ratiba ya mbolea kulingana na zao na vipimo vya udongo.',
            card_irrigation: 'Ushauri wa Umwagiliaji',
            irrigation_desc: 'Kiasi cha maji na ratiba iliyoboreshwa kulingana na hali ya hewa.',
            card_weather: 'Tahadhari ya Hali ya Hewa',
            weather_no_alert: 'Hakuna tahadhari inayotumika kwa sasa',
            weather_desc: 'Chagua mahali na msimu ili kupata taarifa za hali ya hewa.',
            card_scheme: 'Miongozo na Misaada ya Serikali',
            scheme_none: 'Hakuna inayopatikana',
            scheme_desc: 'Ruzuku, viungo vya maombi, na bima kwa zao hili.',
            card_feedback: 'Maoni Kuhusu Ushauri',
            feedback_desc: 'Tusaidie kufunza mfumo wa maamuzi. Je, ushauri huu ulikuwa sahihi?',
            btn_feedback_yes: 'Ndiyo, ulisaidia sana',
            btn_feedback_no: 'Hapana, haukuwa sahihi',
            feedback_comment_placeholder: 'Maoni ya ziada kuhifadhi kwenye mfumo wa mafunzo...',
            btn_submit: 'Wasilisha',
            officer_escalated_cases: 'Maswali Yaliyopelekwa',
            officer_no_cases: 'Hakuna maswali yanayosubiri ukaguzi.',
            officer_no_ticket_title: 'Hakuna Tiketi Iliyochaguliwa',
            officer_no_ticket_desc: 'Chagua tiketi kutoka upande vya kushoto ili kutoa ushauri wa kitaalamu.',
            officer_status_pending: 'INASUBIRI REVIEW YA AFISA KILIMO',
            officer_query_details: 'Maelezo ya Swali la Mkulima',
            officer_uploaded_photo: 'Picha ya Jani Iliyopakiwa',
            officer_draft_title: 'Rasimu ya AI ya Awali',
            officer_label_diagnosis: 'Utambuzi wa Kitaalamu Badala',
            officer_label_pesticide: 'Presha ya Dawa ya Kitaalamu',
            officer_label_fertilizer: 'Ushauri wa Mbolea wa Kitaalamu',
            officer_label_irrigation: 'Ushauri wa Umwagiliaji wa Kitaalamu',
            officer_label_guidance: 'Ujumbe Binafsi / Maelekezo Maalum',
            officer_notes_placeholder: 'Andika maelekezo ya moja kwa moja kwa mkulima...',
            btn_officer_reset: 'Rudisha Kwenye Rasimu ya AI',
            btn_officer_submit: 'Wasilisha Ushauri wa Kitaalamu',
            arch_title: 'Ramani ya Mfumo',
            arch_subtitle: 'Mkaguzi vya Vipengele vya Mfumo',
            status_ready: 'Tayari',
            status_standby: 'Inasubiri',
            arch_instruction_1: 'Bofya sehemu yoyote ya mfumo kwenye picha ili kukagua habari zake za ndani au logi.',
            arch_instruction_2: 'Data inatembea kutoka kushoto kwenda kulia wakati mkulima anauliza maswali.',
            metrics_header: 'Vipimo vya Moja kwa Moja',
            db_tab_knowledge: 'Kanzi ya Magonjwa ya Mazao',
            db_tab_schemes: 'Ruzuku na Mipango ya Kilimo',
            db_tab_logs: 'Kumbukumbu za Maswali',
            db_add_title: 'Ongeza Rekodi ya Maarifa',
            btn_close: 'Funga',
            toast_scan_complete: 'Uchunguzi umekamilika! Kuchambua maeneo ya ugonjwa...',
            toast_ai_complete: 'Ushauri wa AI umetolewa kikamilifu!',
            toast_escalated: 'Uhakika wa AI uko chini! Swali limepelekwa kwa Afisa Kilimo.',
            toast_feedback: 'Maoni yamehifadhiwa! Kurekebisha uzito wa maamuzi ya AI...',
            toast_prompt_save: 'Mfumo wa maelekezo wa Gemini umehifadhiwa!',
            toast_ticket_submit: 'Ushauri wa kitaalamu umewasilishwa kwa mkulima!',
            toast_db_add: 'Rekodi mpya imeongezwa kwenye kanzi ya maarifa!',
            login_subtitle: 'Uingiaji Salama wa Krishi Officer Core',
            btn_google_signin: 'Ingia na Google',
            login_footer: 'Inalindwa na Google Identity & hifadhidata ya Supabase',
            btn_logout: 'Ondoka'
        },
        hi: {
            sidebar_subtitle: 'डिजिटल कृषि सलाहकार',
            nav_farmer: 'किसान पोर्टल',
            nav_officer: 'अधिकारी डैशबोर्ड',
            nav_architecture: 'प्रणाली संरचना',
            nav_kb: 'ज्ञान कोष',
            btn_dark_mode: 'डार्क मोड बदलें',
            status_online: 'AI सलाहकार सक्रिय है',
            view_farmer_title: 'किसान सलाहकार पोर्टल',
            label_language: 'भाषा:',
            label_country: 'देश:',
            label_location: 'स्थान:',
            label_season: 'मौसम:',
            season_wet: 'खरीफ (मानसून/गीला)',
            season_dry: 'रबी (शीतकाल/सूखा)',
            season_summer: 'जायद (गर्मी)',
            card_submit_inquiry: 'पूछताछ दर्ज करें',
            desc_input_method: 'कृषि अधिकारी से पूछने के लिए इनपुट विधि चुनें:',
            method_text: 'टेक्स्ट पूछताछ',
            desc_text: 'लक्षणों का वर्णन करें या फसल के प्रश्न पूछें।',
            placeholder_text: 'जैसे, टमाटर के पत्तों पर पीले धब्बे...',
            suggestions_label: 'सुझाव:',
            sugg_tomato: 'टमाटर की पत्तियां पीली होना',
            sugg_rice: 'धान की पत्ती पर धब्बे',
            method_voice: 'आवाज द्वारा पूछताछ',
            desc_voice: 'क्षेत्रीय भाषा में फसल की बीमारी पूछें।',
            voice_status_ready: 'रिकॉर्ड या सिम्युलेट करने के लिए माइक दबाएं',
            voice_status_listening: 'सुन रहा है... अब बोलें।',
            voice_status_success: 'आवाज इनपुट का अनुवाद सफल रहा!',
            voice_status_error: 'माइक काम नहीं कर रहा। लिखने का प्रयास करें।',
            method_image: 'फसल की छवि अपलोड',
            desc_image: 'बीमारी का पता लगाने के लिए पत्ते की फोटो अपलोड करें।',
            prompt_upload: 'पत्ते की फोटो चुनने के लिए क्लिक करें',
            prompt_sample: 'या परीक्षण के लिए नमूना पत्ता दबाएं:',
            crop_tomato: 'टमाटर का पत्ता',
            crop_rice: 'धान का पत्ता',
            crop_potato: 'आलू का पत्ता',
            history_label: 'पूछताछ इतिहास',
            btn_clear: 'साफ करें',
            history_empty: 'अभी तक कोई पूछताछ इतिहास नहीं है।',
            process_title: 'AI कोर में प्रसंस्करण चल रहा है...',
            process_step_1: 'कृषि ज्ञान कोष की खोज और मॉडल लोड हो रहे हैं...',
            process_step_2: 'सीएनएन रोग वर्गीकरण मॉडल चलाया जा रहा है...',
            process_step_3: 'जेमिनी एलएलएम ज्ञान इंजन से पूछताछ जारी है...',
            process_step_4: 'क्षेत्रीय मौसम एपीआई से डेटा मंगाया जा रहा है...',
            process_step_5: 'संदर्भ-संवेदी निर्णय इंजन कार्य कर रहा है...',
            confidence_low: 'AI का विश्वास स्कोर कम है',
            escalated_subtext: 'सटीक समीक्षा के लिए प्रश्न को कृषि विस्तार अधिकारी को भेज दिया गया है।',
            btn_view_dashboard: 'डैशबोर्ड देखें',
            card_diagnosis: 'रोग निदान',
            diag_healthy: 'स्वस्थ / कोई बीमारी नहीं',
            diag_desc: 'अभी तक किसी बीमारी का निदान नहीं हुआ है। फोटो भेजें या लक्षणों का वर्णन करें।',
            card_pesticide: 'कीटनाशक की सिफारिश',
            val_na: 'लागू नहीं',
            pesticide_desc: 'कीटनाशक के प्रकार, छिड़काव अंतराल और पारिस्थितिक चेतावनियों के लिए प्रश्न दर्ज करें।',
            card_fertilizer: 'उर्वरक सलाह',
            fertilizer_desc: 'फसल के प्रकार और वर्तमान मिट्टी के आधार पर पोषक तत्व समायोजन अनुसूची।',
            card_irrigation: 'सिंचाई के सुझाव',
            irrigation_desc: 'मौसम के पूर्वानुमान के अनुसार अनुकूलित सिंचाई की मात्रा और समय।',
            card_weather: 'मौसम चेतावनी',
            weather_no_alert: 'कोई सक्रिय मौसम चेतावनी नहीं',
            weather_desc: 'स्थानीय मौसम की स्थिति जानने के लिए देश और सीजन चुनें।',
            card_scheme: 'सरकारी योजनाओं का मार्गदर्शन',
            scheme_none: 'कोई योजना उपलब्ध नहीं',
            scheme_desc: 'इस फसल के लिए सब्सिडी, बीमा योजना और आवेदन के लिए लिंक।',
            card_feedback: 'सलाह की गुणवत्ता प्रतिक्रिया',
            feedback_desc: 'सलाह को बेहतर बनाने में मदद करें। क्या यह सिफारिश सही थी?',
            btn_feedback_yes: 'हाँ, बहुत मददगार',
            btn_feedback_no: 'नहीं, गलत सलाह थी',
            feedback_comment_placeholder: 'सीखने वाले इंजन में सहेजने के लिए अतिरिक्त टिप्पणी...',
            btn_submit: 'जमा करें',
            officer_escalated_cases: 'भेजे गए मामले',
            officer_no_cases: 'कोई भी मामला समीक्षा के लिए लंबित नहीं है।',
            officer_no_ticket_title: 'कोई मामला नहीं चुना गया',
            officer_no_ticket_desc: 'सलाह निर्धारित करने के लिए बाईं सूची से किसी मामले को चुनें।',
            officer_status_pending: 'विशेषज्ञ समीक्षा लंबित है',
            officer_query_details: 'किसान की पूछताछ और फोटो विवरण',
            officer_uploaded_photo: 'अपलोड की गई पत्ते की फोटो',
            officer_draft_title: 'AI इंजन का प्रारंभिक प्रारूप',
            officer_label_diagnosis: 'विशेषज्ञ निदान ओवरराइड',
            officer_label_pesticide: 'विशेषज्ञ कीटनाशक पर्चा',
            officer_label_fertilizer: 'विशेषज्ञ उर्वरक सलाह',
            officer_label_irrigation: 'विशेषज्ञ सिंचाई सुझाव',
            officer_label_guidance: 'व्यक्तिगत संदेश / विस्तृत मार्गदर्शन',
            officer_notes_placeholder: 'किसान के लिए व्यक्तिगत निर्देश लिखें...',
            btn_officer_reset: 'प्रारूप पर रीसेट करें',
            btn_officer_submit: 'विशेषज्ञ सलाह जमा करें',
            arch_title: 'सिस्टम वास्तुकला आरेख',
            arch_subtitle: 'इंटरएक्टिव घटक निरीक्षक',
            status_ready: 'तैयार',
            status_standby: 'स्टैंडबाय पर',
            arch_instruction_1: 'घटकों की लाइव स्थिति या डेटाबेस रिकॉर्ड देखने के लिए आरेख पर किसी भी नोड पर क्लिक करें।',
            arch_instruction_2: 'पूछताछ शुरू होने पर डेटा बाईं से दाईं ओर प्रसारित होता है।',
            metrics_header: 'लाइव निगरानी आंकड़े',
            db_tab_knowledge: 'कृषि रोग ज्ञान कोष',
            db_tab_schemes: 'सरकारी कल्याणकारी योजनाएं',
            db_tab_logs: 'लाइव प्रश्नोत्तर इतिहास',
            db_add_title: 'ज्ञान कोष में नया रिकॉर्ड जोड़ें',
            btn_close: 'बंद करें',
            toast_scan_complete: 'पत्ता स्कैन पूरा हुआ! सीएनएन वर्गीकरण जारी है...',
            toast_ai_complete: 'AI सलाहकार सलाह सफलतापूर्वक पूर्ण हुई!',
            toast_escalated: 'AI स्कोर कम! मामला कृषि अधिकारी को सौंप दिया गया।',
            toast_feedback: 'प्रतिक्रिया दर्ज! लर्निंग इंजन के निर्णय वेट को री-ट्रेन किया जा रहा है...',
            toast_prompt_save: 'जेमिनी सिस्टम प्रॉम्ट अपडेट कर दिया गया है!',
            toast_ticket_submit: 'किसान के लिए विशेषज्ञ सलाह सफलतापूर्वक भेजी गई!',
            toast_db_add: 'नया रिकॉर्ड डेटाबेस में सफलतापूर्वक जोड़ा गया!',
            login_subtitle: 'कृषि अधिकारी कोर के लिए सुरक्षित साइन-इन',
            btn_google_signin: 'Google के साथ साइन इन करें',
            login_footer: 'Google Identity और Supabase डेटाबेस द्वारा सुरक्षित',
            btn_logout: 'लॉग आउट'
        },
        ta: {
            sidebar_subtitle: 'டிஜிட்டல் வேளாண் ஆலோசனை',
            nav_farmer: 'விவசாயி போர்டல்',
            nav_officer: 'அதிகாரி டேஷ்போர்டு',
            nav_architecture: 'கட்டமைப்பு வரைபடம்',
            nav_kb: 'அறிவுத் தளம்',
            btn_dark_mode: 'டார்க் மோடு மாற்றுக',
            status_online: 'AI ஆலோசனை மையம் இயங்குகிறது',
            view_farmer_title: 'விவசாய ஆலோசனை போர்டல்',
            label_language: 'மொழி:',
            label_country: 'நாடு:',
            label_location: 'இருப்பிடம்:',
            label_season: 'பருவம்:',
            season_wet: 'காரிஃப் (மழைக்காலம்)',
            season_dry: 'ரபி (குளிர்காலம்/வறண்ட)',
            season_summer: 'சையத் (கோடைக்காலம்)',
            card_submit_inquiry: 'கேள்விகளை கேட்க',
            desc_input_method: 'வேளாண் அதிகாரியிடம் கேட்க ஏதேனும் ஒரு வழியை தேர்வு செய்க:',
            method_text: 'எழுத்து மூலம் கேட்க',
            desc_text: 'பாதிக்கப்பட்ட பயிரின் அறிகுறிகளை எழுதவும்.',
            placeholder_text: 'எ.கா., தக்காளி இலையில் மஞ்சள் புள்ளிகள்...',
            suggestions_label: 'பரிந்துரைகள்:',
            sugg_tomato: 'தக்காளி இலைகள் மஞ்சள் நிறமாவது',
            sugg_rice: 'நெல் இலையில் புள்ளிகள்',
            method_voice: 'குரல் மூலம் கேட்க',
            desc_voice: 'வேளாண் வட்டார மொழியில் பயிர் நோய் பற்றி பேசுக.',
            voice_status_ready: 'பதிவு செய்ய மைக் பொத்தானை அழுத்தவும்',
            voice_status_listening: 'கேட்கிறது... இப்போது பேசவும்.',
            voice_status_success: 'குரல் பேச்சு வெற்றிகரமாக மாற்றப்பட்டது!',
            voice_status_error: 'மைக் வேலை செய்யவில்லை. எழுதி அனுப்பவும்.',
            method_image: 'பயிர் படம் பதிவேற்றம்',
            desc_image: 'நோயைக் கண்டறிய இலையின் புகைப்படத்தைப் பதிவேற்றவும்.',
            prompt_upload: 'இலையின் புகைப்படத்தைத் தேர்வு செய்ய கிளிக் செய்க',
            prompt_sample: 'அல்லது மாதிரி இலையை கிளிக் செய்து சோதிக்கவும்:',
            crop_tomato: 'தக்காளி இலை',
            crop_rice: 'நெல் இலை',
            crop_potato: 'உருளை இலை',
            history_label: 'கேள்வி வரலாறு',
            btn_clear: 'அழிக்க',
            history_empty: 'இதுவரை கேள்வி வரலாறு எதுவும் இல்லை.',
            process_title: 'AI மையத்தில் செயலாக்கப்படுகிறது...',
            process_step_1: 'வேளாண் அறிவுத்தளத்தை ஆராய்கிறது...',
            process_step_2: 'CNN இலை நோய் கண்டறியும் மாதிரி இயங்குகிறது...',
            process_step_3: 'ஜெமினி LLM அறிவு எஞ்சின் ஆய்வு செய்கிறது...',
            process_step_4: 'வானிலை தரவு பெறப்படுகிறது...',
            process_step_5: 'இருப்பிட-பருவ முடிவு எஞ்சின் இயங்குகிறது...',
            confidence_low: 'AI நம்பிக்கை அளவு குறைவாக உள்ளது',
            escalated_subtext: 'சரியான ஆலோசனைக்கு கேள்வி வேளாண் விரிவாக்க அதிகாரியிடம் அனுப்பப்பட்டது.',
            btn_view_dashboard: 'டேஷ்போர்டு பார்க்க',
            card_diagnosis: 'பயிர் நோய் கண்டறிதல்',
            diag_healthy: 'பயிர் ஆரோக்கியமானது / கேள்விகள் இல்லை',
            diag_desc: 'நோய் எதுவும் கண்டறியப்படவில்லை. இலையின் படத்தை அனுப்பவும் அல்லது அறிகுறிகளை விளக்கவும்.',
            card_pesticide: 'பரிந்துரைக்கப்படும் பூச்சிக்கொல்லி',
            val_na: 'பொருந்தாது',
            pesticide_desc: 'பூச்சிக்கொல்லி வகை, தெளிக்கும் இடைவெளி மற்றும் சுற்றுச்சூழல் எச்சரிக்கைகளுக்கு கேள்வி கேட்கவும்.',
            card_fertilizer: 'உர மேலாண்மை ஆலோசனை',
            fertilizer_desc: 'பயிர் வகை மற்றும் தற்போதைய மண்ணின் தன்மையைப் பொறுத்து உர அளவு அட்டவணை.',
            card_irrigation: 'நீர் பாசன பரிந்துரைகள்',
            irrigation_desc: 'வானிலை முன்னறிவிப்புக்கு ஏற்ப உகந்த பாசன அளவு மற்றும் காலம்.',
            card_weather: 'வானிலை எச்சரிக்கைகள்',
            weather_no_alert: 'வானிலை எச்சரிக்கைகள் எதுவும் இல்லை',
            weather_desc: 'இருப்பிட வானிலை அறிய நாடு மற்றும் பருவத்தை தேர்வு செய்யவும்.',
            card_scheme: 'அரசு திட்டங்கள் வழிகாட்டுதல்',
            scheme_none: 'திட்டங்கள் எதுவும் இல்லை',
            scheme_desc: 'இந்த பயிர்க்கான மானியம், பயிர் காப்பீட்டுத் திட்டம் மற்றும் விண்ணப்பிக்கும் இணைப்பு.',
            card_feedback: 'ஆலோசனை தர கருத்து',
            feedback_desc: 'ஆலோசனைகளை மேம்படுத்த உதவவும். இந்த பரிந்துரை சரியாக இருந்ததா?',
            btn_feedback_yes: 'ஆம், மிகவும் பயனுள்ளது',
            btn_feedback_no: 'இல்லை, தவறான ஆலோசனை',
            feedback_comment_placeholder: 'மெஷின் லேர்னிங் எஞ்சினில் சேமிக்க கூடுதல் கருத்து...',
            btn_submit: 'சமர்ப்பிக்க',
            officer_escalated_cases: 'அனுப்பப்பட்ட வழக்குகள்',
            officer_no_cases: 'மதிப்பாய்வு செய்ய எந்த வழக்கும் நிலுவையில் இல்லை.',
            officer_no_ticket_title: 'வழக்கு எதுவும் தேர்ந்தெடுக்கப்படவில்லை',
            officer_no_ticket_desc: 'ஆலோசனை வழங்க இடது பட்டியலில் உள்ள வழக்குகளில் ஒன்றை தேர்வு செய்யவும்.',
            officer_status_pending: 'அதிகாரியின் மதிப்பாய்வுக்காகக் காத்திருக்கிறது',
            officer_query_details: 'விவசாயியின் கேள்வி மற்றும் புகைப்பட விவரங்கள்',
            officer_uploaded_photo: 'பதிவேற்றப்பட்ட இலையின் புகைப்படம்',
            officer_draft_title: 'AI எஞ்சினின் ஆரம்ப வரைவு',
            officer_label_diagnosis: 'அதிகாரியின் நோய் கண்டறிதல்',
            officer_label_pesticide: 'அதிகாரியின் பூச்சிக்கொல்லி பரிந்துரை',
            officer_label_fertilizer: 'அதிகாரியின் உர மேலாண்மை',
            officer_label_irrigation: 'அதிகாரியின் பாசன மேலாண்மை',
            officer_label_guidance: 'விவசாயிக்கான தனிப்பட்ட செய்தி / விரிவான ஆலோசனை',
            officer_notes_placeholder: 'விவசாயிக்கான தனிப்பட்ட அறிவுறுத்தல்களை எழுதவும்...',
            btn_officer_reset: 'வரைவுக்கு மீட்டமை',
            btn_officer_submit: 'அதிகாரி ஆலோசனையை சமர்ப்பிக்கவும்',
            arch_title: 'கட்டமைப்பு வரைபடம்',
            arch_subtitle: 'ஊடாடும் கூறுகள் ஆய்வாளர்',
            status_ready: 'தயார்',
            status_standby: 'காத்திருப்பில் உள்ளது',
            arch_instruction_1: 'கூறுகளின் நேரடி நிலை அல்லது தரவுத்தளத்தை பார்க்க வரைபடத்தில் உள்ள ஏதேனும் ஒரு குறியீட்டை கிளிக் செய்யவும்.',
            arch_instruction_2: 'விவசாயி கேள்வி கேட்கும்போது தரவு இடமிருந்து வலமாக பாய்கிறது.',
            metrics_header: 'நேரடி கண்காணிப்பு அளவீடுகள்',
            db_tab_knowledge: 'வேளாண் பயிர் நோய் அறிவுத்தளம்',
            db_tab_schemes: 'அரசு நலத்திட்டங்கள் பட்டியல்',
            db_tab_logs: 'நேரடி கேள்வி பதிவுகள்',
            db_add_title: 'புதிய அறிவுத்தள பதிவை சேர்க்க',
            btn_close: 'மூடவும்',
            toast_scan_complete: 'இலை ஸ்கேன் முடிந்தது! நோய் கண்டறியும் பகுப்பாய்வு நடக்கிறது...',
            toast_ai_complete: 'AI ஆலோசனைகள் வெற்றிகரமாக முடிந்தது!',
            toast_escalated: 'AI நம்பிக்கை குறைவு! கேள்வி வேளாண் அதிகாரிக்கு அனுப்பப்பட்டது.',
            toast_feedback: 'கருத்து சேமிக்கப்பட்டது! AI முடிவுகளின் எடைகள் மாற்றி அமைக்கப்படுகிறது...',
            toast_prompt_save: 'ஜெமினி கணினி அறிவுறுத்தல் புதுப்பிக்கப்பட்டது!',
            toast_ticket_submit: 'விவசாயிக்கு அதிகாரி ஆலோசனை வெற்றிகரமாக அனுப்பப்பட்டது!',
            toast_db_add: 'புதிய பதிவு வெற்றிகரமாக சேர்க்கப்பட்டது!',
            login_subtitle: 'கிருஷி அதிகாரி கோர் பாதுகாப்பான உள்நுழைவு',
            btn_google_signin: 'Google உடன் உள்நுழைக',
            login_footer: 'Google Identity & Supabase தரவுத்தளத்தால் பாதுகாக்கப்பட்டது',
            btn_logout: 'வெளியேறு'
        },
        ml: {
            sidebar_subtitle: 'ഡിജിറ്റൽ കാർഷിക ഉപദേശകൻ',
            nav_farmer: 'കർഷക പോർട്ടൽ',
            nav_officer: 'ഉദ്യോഗസ്ഥ ഡാഷ്‌ബോർഡ്',
            nav_architecture: 'സിസ്റ്റം ഘടന',
            nav_kb: 'വിജ്ഞാന കോശം',
            btn_dark_mode: 'ഡാർക്ക് മോഡ് മാറ്റുക',
            status_online: 'AI ഉപദേശക കേന്ദ്രം സജീവമാണ്',
            view_farmer_title: 'കർഷക ഉപദേശക പോർട്ടൽ',
            label_language: 'ഭാഷ:',
            label_country: 'രാജ്യം:',
            label_location: 'സ്ഥലം:',
            label_season: 'കാലാവസ്ഥ:',
            season_wet: 'ഖാരിഫ് (വർഷകാലം/മഴ)',
            season_dry: 'റബി (ശീതകാലം/വരണ്ട)',
            season_summer: 'സൈദ് (വേനൽക്കാലം)',
            card_submit_inquiry: 'ചോദ്യങ്ങൾ സമർപ്പിക്കുക',
            desc_input_method: 'കൃഷി ഓഫീസറോട് ചോദിക്കാൻ ഒരു മാർഗ്ഗം തിരഞ്ഞെടുക്കുക:',
            method_text: 'എഴുത്ത് രൂപത്തിലുള്ള ചോദ്യം',
            desc_text: 'ലക്ഷണങ്ങൾ വിവരിക്കുകയോ വിളയെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ ചോദിക്കുകയോ ചെയ്യുക.',
            placeholder_text: 'ഉദാഹരണത്തിന്, തക്കാളിയിലയിൽ മഞ്ഞ കുത്തുകൾ...',
            suggestions_label: 'നിർദ്ദേശങ്ങൾ:',
            sugg_tomato: 'തക്കാളിയിലകൾ മഞ്ഞനിറമാകുന്നു',
            sugg_rice: 'നെല്ലിലയിലെ പുള്ളികൾ',
            method_voice: 'ശബ്ദ രൂപത്തിലുള്ള ചോദ്യം',
            desc_voice: 'പ്രാദേശിക ഭാഷയിൽ വിളകളുടെ രോഗത്തെക്കുറിച്ച് സംസാരിക്കുക.',
            voice_status_ready: 'റെക്കോർഡ് അല്ലെങ്കിൽ സിമുലേറ്റ് ചെയ്യാൻ മൈക്ക് അമർത്തുക',
            voice_status_listening: 'കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കുക.',
            voice_status_success: 'വോയ്‌സ് ചോദ്യം വിജയകരമായി പരിവർത്തനം ചെയ്തു!',
            voice_status_error: 'മൈക്ക് പ്രവർത്തിക്കുന്നില്ല. എഴുതി അയക്കാൻ ശ്രമിക്കുക.',
            method_image: 'വിളയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക',
            desc_image: 'രോഗനിർണ്ണയത്തിനായി ഇലയുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക.',
            prompt_upload: 'ഇലയുടെ ഫോട്ടോ തിരഞ്ഞെടുക്കാൻ ക്ലിക്ക് ചെയ്യുക',
            prompt_sample: 'അല്ലെങ്കിൽ പരീക്ഷിക്കാൻ ഒരു മാതൃക ഇല ക്ലിക്ക് ചെയ്യുക:',
            crop_tomato: 'തക്കാളിയില',
            crop_rice: 'നെല്ലില',
            crop_potato: 'ഉരുളക്കിഴങ്ങ് ഇല',
            history_label: 'ചോദ്യ ചരിത്രം',
            btn_clear: 'വ്യത്തിയാക്കുക',
            history_empty: 'ചോദ്യ ചരിത്രങ്ങൾ ഒന്നും തന്നെയില്ല.',
            process_title: 'AI കേന്ദ്രത്തിൽ പ്രോസസ്സ് ചെയ്യുന്നു...',
            process_step_1: 'കാർഷിക വിവരശേഖരം പരിശോധിക്കുന്നു...',
            process_step_2: 'CNN ഇല രോഗനിർണ്ണയ മോഡൽ പ്രവർത്തിക്കുന്നു...',
            process_step_3: 'ജെമിനി LLM വിജ്ഞാന എഞ്ചിൻ വിശകലനം ചെയ്യുന്നു...',
            process_step_4: 'കാലാവസ്ഥാ ഡാറ്റ ശേഖരിക്കുന്നു...',
            process_step_5: 'സാഹചര്യാനുസൃത തീരുമാന എഞ്ചിൻ വിലയിരുത്തുന്നു...',
            confidence_low: 'AI രോഗനിർണ്ണയ വിശ്വാസ്യത കുറവാണ്',
            escalated_subtext: 'ശരിയായ ഉപദേശത്തിനായി ചോദ്യം കൃഷി ഓഫീസർക്ക് കൈമാറിയിരിക്കുന്നു.',
            btn_view_dashboard: 'ഡാഷ്‌ബോർഡ് കാണുക',
            card_diagnosis: 'രോഗനിർണ്ണയം',
            diag_healthy: 'ആരോഗ്യമുള്ള വിള / ചോദ്യങ്ങൾ സമർപ്പിച്ചിട്ടില്ല',
            diag_desc: 'രോഗങ്ങളൊന്നും കണ്ടെത്തിയിട്ടില്ല. ഇലയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുകയോ ലക്ഷണങ്ങൾ വിവരിക്കുകയോ ചെയ്യുക.',
            card_pesticide: 'നിർദ്ദേശിക്കുന്ന കീടനാശിനി',
            val_na: 'ബാധകമല്ല',
            pesticide_desc: 'കീടനാശിനിയുടെ തരം, തളിക്കേണ്ട ഇടവേളകൾ, പരിസ്ഥിതി ജാഗ്രതാ നിർദ്ദേശങ്ങൾ എന്നിവ കാണാൻ ചോദ്യം സമർപ്പിക്കുക.',
            card_fertilizer: 'വളപ്രയോഗ ഉപദേശം',
            fertilizer_desc: 'വിളയുടെ ഇനവും നിലവിലെ മണ്ണിലെ മൂലകങ്ങളും അടിസ്ഥാനമാക്കിയുള്ള വളപ്രയോഗ ഷെഡ്യൂൾ.',
            card_irrigation: 'നനയ്ക്കൽ നിർദ്ദേശങ്ങൾ',
            irrigation_desc: 'കാലാവസ്ഥാ പ്രവചനത്തിന് അനുസൃതമായി ക്രമീകരിച്ച നനയ്ക്കേണ്ട അളവും സമയവും.',
            card_weather: 'കാലാവസ്ഥാ മുന്നറിയിപ്പുകൾ',
            weather_no_alert: 'കാലാവസ്ഥാ മുന്നറിയിപ്പുകൾ ഒന്നും തന്നെയില്ല',
            weather_desc: 'പ്രാദേശിക കാലാവസ്ഥ അറിയാൻ രാജ്യം, സീസൺ എന്നിവ തിരഞ്ഞെടുക്കുക.',
            card_scheme: 'സർക്കാർ പദ്ധതികളുടെ മാർഗ്ഗനിർദ്ദേശം',
            scheme_none: 'പദ്ധതികൾ ഒന്നും ലഭ്യമല്ല',
            scheme_desc: 'ഈ വിളയ്ക്കുള്ള സബ്‌സിഡികൾ, വിള ഇൻഷുറൻസ് പദ്ധതികൾ, അപേക്ഷിക്കാനുള്ള ലിങ്ക്.',
            card_feedback: 'ഉപദേശത്തിന്റെ ഗുണനിലവാര അഭിപ്രാயம்',
            feedback_desc: 'AI ഉപദേശങ്ങളെ മെച്ചപ്പെടുത്താൻ സഹായിക്കുക. ഈ നിർദ്ദേശം ശരിയായിരുന്നോ?',
            btn_feedback_yes: 'അതെ, വളരെ ഉപകാരപ്പെട്ടു',
            btn_feedback_no: 'അല്ല, തെറ്റായ ഉപദേശമായിരുന്നു',
            feedback_comment_placeholder: 'മെഷീൻ ലേണിംഗ് എഞ്ചിനിൽ സൂക്ഷിക്കാൻ നിങ്ങളുടെ അഭിപ്രായം എഴുതുക...',
            btn_submit: 'സമർപ്പിക്കുക',
            officer_escalated_cases: 'കൈമാറിയ കേസുകൾ',
            officer_no_cases: 'പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്ന കേസുകൾ ഒന്നും തന്നെയില്ല.',
            officer_no_ticket_title: 'കേസുകൾ ഒന്നും തിരഞ്ഞെടുത്തിട്ടില്ല',
            officer_no_ticket_desc: 'കാർഷിക ഉപദേശം നൽകാൻ ഇടതുവശത്തെ പട്ടികയിൽ നിന്നും ഒരു കേസ് തിരഞ്ഞെടുക്കുക.',
            officer_status_pending: 'കൃഷി ഓഫീസറുടെ പരിശോധനയ്ക്കായി കാത്തിരിക്കുന്നു',
            officer_query_details: 'കർഷകന്റെ ചോദ്യവും ഫോട്ടോ വിവരങ്ങളും',
            officer_uploaded_photo: 'അപ്‌ലോഡ് ചെയ്ത ഇലയുടെ ചിത്രം',
            officer_draft_title: 'AI എഞ്ചിന്റെ പ്രാരംഭ രൂപരേഖ',
            officer_label_diagnosis: 'കൃഷി ഓഫീസറുടെ രോഗനിർണ്ണയം',
            officer_label_pesticide: 'ഓഫീസർ നിർദ്ദേശിക്കുന്ന കീടനാശിനി',
            officer_label_fertilizer: 'ഓഫീസർ നിർദ്ദേശിക്കുന്ന വളപ്രയോഗം',
            officer_label_irrigation: 'ഓഫീസർ നിർദ്ദേശിക്കുന്ന നനയ്ക്കൽ രീതി',
            officer_label_guidance: 'കർഷകനുള്ള സന്ദേശം / വിശദമായ നിർദ്ദേശങ്ങൾ',
            officer_notes_placeholder: 'കർഷകന് നൽകാനുള്ള വ്യക്തിഗത നിർദ്ദേശങ്ങൾ ഇവിടെ എഴുതുക...',
            btn_officer_reset: 'രൂപരേഖയിലേക്ക് മാറ്റുക',
            btn_officer_submit: 'ഓഫീസർ ഉപദേശം സമർപ്പിക്കുക',
            arch_title: 'സിസ്റ്റം ഘടന മാപ്പ്',
            arch_subtitle: 'ഇന്ററാക്ടീവ് ഘടക പരിശോധകൻ',
            status_ready: 'തയ്യാറാണ്',
            status_standby: 'പ്രവർത്തന സജ്ജം',
            arch_instruction_1: 'ഘടകങ്ങളുടെ തത്സമയ വിവരങ്ങൾ കാണാൻ ഡയഗ്രാമിലെ ഏതെങ്കിലും ചിഹ്നത്തിൽ ക്ലിക്ക് ചെയ്യുക.',
            arch_instruction_2: 'കർഷകർ ചോദ്യങ്ങൾ ചോദിക്കുമ്പോൾ വിവരങ്ങൾ ഇടതു നിന്നും വലത്തോട്ട് പ്രവഹിക്കുന്നു.',
            metrics_header: 'തത്സമയ നിരീക്ഷണ അളവുകൾ',
            db_tab_knowledge: 'കാർഷിക രോഗ വിജ്ഞാന കോശം',
            db_tab_schemes: 'സർക്കാർ ക്ഷേമ പദ്ധതികൾ',
            db_tab_logs: 'തത്സമയ ചോദ്യ ലോഗുകൾ',
            db_add_title: 'വിജ്ഞാന കോശത്തിലേക്ക് പുതിയ വിവരങ്ങൾ ചേർക്കുക',
            btn_close: 'അടയ്ക്കുക',
            toast_scan_complete: 'ഇല പരിശോധന പൂർത്തിയായി! രോഗനിർണ്ണയ പ്രക്രിയകൾ നടക്കുന്നു...',
            toast_ai_complete: 'AI ഉപദേശങ്ങൾ വിജയകരമായി പൂർത്തിയായി!',
            toast_escalated: 'AI രോഗനിർണ്ണയം പരാജയം! കേസ് കൃഷി ഓഫീസർക്ക് കൈമാറി.',
            toast_feedback: 'അഭിപ്രായം രേഖപ്പെടുത്തി! AI നിർണ്ണയത്തിന്റെ വെയ്റ്റുകൾ മാറ്റിയമർക്കുന്നു...',
            toast_prompt_save: 'ജെമിനി നിർദ്ദേശങ്ങൾ വിജയകരമായി സേവ് ചെയ്തു!',
            toast_ticket_submit: 'കർഷകന് കൃഷി ഓഫീസർ ഉപദേശം വിജയകരമായി അയച്ചു!',
            toast_db_add: 'പുതിയ വിവരങ്ങൾ വിജയകരമായി കൂട്ടിച്ചേർത്തു!',
            login_subtitle: 'കൃഷി ഓഫീസർ കോറിലേക്കുള്ള സുരക്ഷിത ലോഗിൻ',
            btn_google_signin: 'Google ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക',
            login_footer: 'Google Identity, Supabase ഡാറ്റാബേസ് എന്നിവയാൽ സുരക്ഷിതമാണ്',
            btn_logout: 'ലോഗ് ഔട്ട്'
        }
    };

    // ----------------------------------------------------
    // 2. COUNTRY TO SUB-NATIONAL REGIONS DATABASE
    // ----------------------------------------------------
    const countryLocations = {
        in: {
            countryName: 'India',
            locations: [
                { id: 'kerala_palakkad', name: 'Palakkad, Kerala', weatherKey: 'in_palakkad' },
                { id: 'tamilnadu_coimbatore', name: 'Coimbatore, Tamil Nadu', weatherKey: 'in_coimbatore' },
                { id: 'karnataka_mandya', name: 'Mandya, Karnataka', weatherKey: 'in_mandya' },
                { id: 'kerala_wayanad', name: 'Wayanad, Kerala', weatherKey: 'in_wayanad' }
            ]
        },
        us: {
            countryName: 'United States',
            locations: [
                { id: 'ca_valley', name: 'Central Valley, California', weatherKey: 'us_ca_valley' },
                { id: 'wa_yakima', name: 'Yakima Valley, Washington', weatherKey: 'us_wa_yakima' },
                { id: 'me_aroostook', name: 'Aroostook County, Maine', weatherKey: 'us_me_aroostook' },
                { id: 'or_willamette', name: 'Willamette Valley, Oregon', weatherKey: 'us_or_willamette' }
            ]
        },
        br: {
            countryName: 'Brazil',
            locations: [
                { id: 'br_mato_grosso', name: 'Sorriso, Mato Grosso', weatherKey: 'br_sorriso' },
                { id: 'br_petrolina', name: 'Petrolina, Pernambuco', weatherKey: 'br_petrolina' },
                { id: 'br_bento', name: 'Bento Gonçalves, Rio Grande do Sul', weatherKey: 'br_bento' },
                { id: 'br_rib_preto', name: 'Ribeirão Preto, São Paulo', weatherKey: 'br_rib_preto' }
            ]
        },
        ke: {
            countryName: 'Kenya',
            locations: [
                { id: 'ke_nakuru', name: 'Nakuru, Rift Valley', weatherKey: 'ke_nakuru' },
                { id: 'ke_uasin', name: 'Eldoret, Uasin Gishu', weatherKey: 'ke_uasin' },
                { id: 'ke_kiambu', name: 'Kiambu, Central', weatherKey: 'ke_kiambu' },
                { id: 'ke_kakamega', name: 'Kakamega, Western', weatherKey: 'ke_kakamega' }
            ]
        },
        jp: {
            countryName: 'Japan',
            locations: [
                { id: 'jp_hokkaido', name: 'Hokkaido (Northern)', weatherKey: 'jp_hokkaido' },
                { id: 'jp_niigata', name: 'Niigata (Chubu)', weatherKey: 'jp_niigata' },
                { id: 'jp_kagoshima', name: 'Kagoshima (Kyushu)', weatherKey: 'jp_kagoshima' },
                { id: 'jp_yamanashi', name: 'Yamanashi (Chubu)', weatherKey: 'jp_yamanashi' }
            ]
        }
    };

    const weatherMockData = {
        // India
        'in_palakkad': { temp: '29°C', humidity: '88%', condition: 'Heavy Rain', alert: { en: 'High humidity: Ideal for fungal growth. Prevent overhead watering.', es: 'Humedad alta: Ideal para hongos. Evite riego por aspersión.', pt: 'Humidade alta: Ideal para fungos. Evite irrigação aérea.', ja: '高湿度：真菌増殖に最適。頭上からの散水を避けてください。', sw: 'Unyevu wa juu: Inafaa kwa fangasi. Epuka kumwagilia juu.', hi: 'उच्च आर्द्रता: फफूंद वृद्धि के लिए अनुकूल। ऊपर से सिंचाई रोकें।', ta: 'அதிக ஈப்பப்பதம்: பூஞ்சை வளர்ச்சிக்கு உகந்தது. பயிர் மேல் நீர் தெளிக்க வேண்டாம்.', ml: 'അമിതമായ ഈർപ്പം: പൂപ്പൽ ബാധക്ക് സാധ്യത. ചെടിയുടെ മുകളിൽ വെള്ളം ഒഴിക്കുന്നത് ഒഴിവാക്കുക.' } },
        'in_coimbatore': { temp: '32°C', humidity: '64%', condition: 'Partly Cloudy', alert: { en: 'Dry spell advisory: Monitor soil moisture and irrigate regularly.', es: 'Alerta de sequía: Monitoree humedad del suelo y riegue con frecuencia.', pt: 'Alerta de seca: Monitore a humidade do solo e irrigue regularmente.', ja: '乾燥注意報：土壌水分を監視し、定期的に灌水してください。', sw: 'Tahadhari ya ukame: Fuatilia unyevu wa udongo na umwagilie mara kwa mara.', hi: 'सूखा अलर्ट: मिट्टी की नमी की निगरानी करें और नियमित रूप से सिंचाई करें।', ta: 'வறண்ட வானிலை: மண்ணின் ஈரப்பதத்தைக் கண்காணித்து தவறாமல் பாசனம் செய்யவும்.', ml: 'വരണ്ട കാലാവസ്ഥ: മണ്ണിലെ ഈർപ്പം നിരീക്ഷിക്കുക, കൃത്യമായി നനയ്ക്കുക.' } },
        'in_mandya': { temp: '31°C', humidity: '55%', condition: 'Sunny', alert: { en: 'Clear weather: Good for harvesting. Standard watering required.', es: 'Buen clima: Ideal para cosecha. Riego estándar requerido.', pt: 'Clima limpo: Ideal para colheita. Irrigação padrão necessária.', ja: '晴天：収穫に適しています。標準的な灌水を行ってください。', sw: 'Hali ya hewa nzuri: Nzuri kwa kuvuna. Umwagiliaji wa kawaida unahitajika.', hi: 'साफ़ मौसम: कटाई के लिए अच्छा। सामान्य सिंचाई की आवश्यकता।', ta: 'தெளிவான வானிலை: அறுவடைக்கு ஏற்றது. வழக்கமான நீர் பாசனம் தேவை.', ml: 'നല്ല കാലാവസ്ഥ: വിളവെടുപ്പിന് അനുയോജ്യം. സാധാരണ രീതിയിൽ നനയ്ക്കുക.' } },
        'in_wayanad': { temp: '24°C', humidity: '92%', condition: 'Thunderstorms', alert: { en: 'Flood Risk: Clear drain channels immediately to avoid root rot.', es: 'Riesgo de inundación: Limpie canales de drenaje para evitar pudrición de raíces.', pt: 'Risco de inundação: Limpe canais de drenagem para evitar podridão radicular.', ja: '洪水リスク：根腐れを防ぐため、直ちに排水溝を清掃してください。', sw: 'Hatari ya mafuriko: Safisha mifereji ya maji mara moja ili kuepuka kuoza kwa mizizi.', hi: 'बाढ़ का खतरा: जल निकासी चैनलों को तुरंत साफ करें ताकि जड़ें न सड़ें।', ta: 'வெள்ள அபாயம்: வேர் அழுகலைத் தவிர்க்க வடிகால் கால்வாய்களை உடனடியாக சுத்தம் செய்யவும்.', ml: 'വെള്ളപ്പൊക്ക സാധ്യത: വേരുകൾ ചീയുന്നത് ഒഴിവാക്കാൻ ഓടകൾ വൃത്തിയാക്കുക.' } },
        // US
        'us_ca_valley': { temp: '37°C', humidity: '28%', condition: 'Hot/Dry', alert: { en: 'Extreme heat warning: Increase irrigation cycles by 20%.', es: 'Alerta de calor extremo: Aumente ciclos de riego en 20%.', pt: 'Calor extremo: Aumente os ciclos de irrigação em 20%.', ja: '猛暑警告：水やり回数を20%増やしてください。', sw: 'Joto kali: Ongeza umwagiliaji kwa asilimia 20.', hi: 'अत्यधिक गर्मी: सिंचाई चक्र में 20% की वृद्धि करें।', ta: 'கடுமையான வெப்ப எச்சரிக்கை: நீர் பாசன அளவை 20% அதிகரிக்கவும்.', ml: 'അമിതമായ ചൂട്: നനയ്ക്കുന്നതിന്റെ അളവ് 20% വർദ്ധിപ്പിക്കുക.' } },
        'us_wa_yakima': { temp: '26°C', humidity: '42%', condition: 'Sunny', alert: { en: 'Mild climate: Ideal for fruit set. Apply balanced NPK.', es: 'Clima templado: Ideal para cuajado de frutos. Aplique NPK balanceado.', pt: 'Clima ameno: Ideal para frutificação. Aplique NPK balanceado.', ja: '温暖な気候：結実に適しています。バランスの良い肥料を施用してください。', sw: 'Hali ya hewa nzuri: Inafaa kwa matunda. Weka mbolea ya NPK.', hi: 'हल्का मौसम: फल लगने के लिए आदर्श। संतुलित एनपीके डालें।', ta: 'மிதமான காலநிலை: பூக்கள் காய்க்க உகந்தது. சீரான உரங்களை இடவும்.', ml: 'അനുകൂല കാലാവസ്ഥ: കായ്ഫലത്തിന് അനുയോജ്യം. സമീകൃത വളപ്രयोगം നടത്തുക.' } },
        'us_me_aroostook': { temp: '20°C', humidity: '72%', condition: 'Foggy', alert: { en: 'Cool/Humid: Monitor potato leaves for early signs of Late Blight.', es: 'Fresco/Húmedo: Monitoree hojas de patata ante signos de Tizón Tardío.', pt: 'Frio/Húmido: Monitore as batatas para sinais de Requeima.', ja: '涼しく多湿：ジャガイモの葉を監視し、早期の疫病発生に注意してください。', sw: 'Baridi/Unyevu: Fuatilia majani ya viazi kwa dalili za ugonjwa wa ukungu.', hi: 'ठंडा/नम मौसम: आलू के पत्तों पर लेट ब्लाइट के शुरुआती लक्षणों की निगरानी करें।', ta: 'குளிர்/ஈரப்பதம்: உருளைக்கிழங்கு इலைகளில் பிளைட் நோய் அறிகுறிகளைக் கண்காணிக்கவும்।', ml: 'തണുത്ത അന്തരീക്ഷം: ഉരുളക്കിഴങ്ങ് ഇലകളിൽ രോഗബാധകൾ ഉണ്ടോ എന്ന് പരിശോധിക്കുക.' } },
        'us_or_willamette': { temp: '22°C', humidity: '68%', condition: 'Light Drizzle', alert: { en: 'Damp foliage warning: Postpone fungicide spray until leaves dry.', es: 'Follaje húmedo: Posponga fungicidas hasta que las hojas se sequen.', pt: 'Folhagem húmida: Adie fungicidas até as folhas secarem.', ja: '葉の濡れ警告：葉が乾くまで殺菌剤の散布を延期してください。', sw: 'Tahadhari ya majani kuwa majimaji: Ahirisha dawa ya kuvu hadi majani yakauke.', hi: 'पत्ते गीले: पत्तों के सूखने तक कवकनाशी छिड़काव स्थगित करें।', ta: 'ஈரமான இலைகள்: இலைகள் காய்ந்தவுடன் பூஞ்சை காளான் மருந்து தெளிக்கவும்.', ml: 'ഇലകളിൽ ഈർപ്പം: ഇലകൾ ഉണങ്ങുന്നതുവരെ കുമിൾനാശിനി തളിക്കുന്നത് ഒഴിവാക്കുക.' } },
        // Brazil
        'br_sorriso': { temp: '33°C', humidity: '74%', condition: 'Showers', alert: { en: 'Humid conditions: Monitor crops for rust infection.', es: 'Clima húmedo: Vigile infecciones de roya en la soja.', pt: 'Condições húmidas: Monitore as culturas para ferrugem da soja.', ja: '湿潤状態：大豆のサビ病の発生に注意してください。', sw: 'Hali ya hewa ya unyevu: Fuatilia kutu kwenye mazao.', hi: 'नम स्थिति: फसलों पर रस्ट इन्फेक्शन की निगरानी करें।', ta: 'அதிக ஈரப்பதம்: பயிரில் துரு நோய் தொற்று ஏற்படுகிறதா என கவனிக்கவும்.', ml: 'ഈർപ്പമുള്ള അന്തരീക്ഷം: ഇലകളിൽ തുരുമ്പ് രോഗം വരാൻ സാധ്യതയുണ്ട്.' } },
        'br_petrolina': { temp: '34°C', humidity: '48%', condition: 'Breezy/Dry', alert: { en: 'High evaporation rates: Drip irrigation suggested early morning.', es: 'Alta evaporación: Se sugiere riego por goteo temprano en la mañana.', pt: 'Alta evaporação: Sugere-se irrigação gota-a-gota de manhã cedo.', ja: '蒸発量大：早朝の点滴灌水を推奨します。', sw: 'Uvukizaji mkubwa: Umwagiliaji wa matone unapendekezwa asubuhi na mapema.', hi: 'वाष्पीकरण अधिक: सुबह जल्दी ड्रिप सिंचाई करने का सुझाव।', ta: 'அதிக நீர் ஆவியாதல்: அதிகாலையில் சொட்டு நீர் பாசனம் செய்ய பரிந்துரைக்கப்படுகிறது.', ml: 'ബാഷ്പീകരണം കൂടുതൽ: അതിരാവിലെ തുള്ളിനന നൽകാൻ നിർദ്ദേശിക്കുന്നു.' } },
        // Kenya
        'ke_nakuru': { temp: '21°C', humidity: '62%', condition: 'Cloudy', alert: { en: 'Cooler temperatures: Reduced water evaporation; maintain light watering.', es: 'Clima fresco: Menor evaporación; mantenga riego moderado.', pt: 'Clima fresco: Evaporação reduzida; mantenha irrigação moderada.', ja: '涼しい気候：蒸発量が少ないため、軽めの灌水を維持してください。', sw: 'Halijoto ya chini: Uvukizaji umepungua; mwagilia maji kidogo tu.', hi: 'ठंडा तापमान: कम वाष्पीकरण; हल्की सिंचाई जारी रखें।', ta: 'குளிர்ந்த வெப்பநிலை: குறைந்த நீர் ஆவியாதல்; மிதமான நீர்ப்பாசனம் செய்யவும்.', ml: 'കുറഞ്ഞ താപനില: ബാഷ്പീകരണം കുറവാണ്; നനയ്ക്കുന്നത് കുറയ്ക്കുക.' } },
        // Japan
        'jp_hokkaido': { temp: '19°C', humidity: '82%', condition: 'Overcast', alert: { en: 'Damp overcast weather: Favorable for fungal pathogens.', es: 'Día nublado y húmedo: Propicio para hongos patógenos.', pt: 'Nublado e húmido: Favorável a fungos patógenos.', ja: '曇天多湿：カビなどの病原菌が発生しやすい条件です。', sw: 'Hali ya hewa ya unyevu na mawingu: Inafaa kwa fangasi.', hi: 'नम बादल छाए मौसम: फंगल रोगजनकों के लिए अनुकूल।', ta: 'ஈரமான மேகമൂட்டமான வானிலை: பூஞ்சை நோய்க்கிருமிகள் பரவ வாய்ப்பு.', ml: 'മേഘാവൃതമായ അന്തരീക്ഷം: കുമിൾ രോഗങ്ങൾ പടരാൻ അനുകൂല സാഹചര്യം.' } },
        'jp_niigata': { temp: '25°C', humidity: '78%', condition: 'Rainy', alert: { en: 'Extended wet leaf surface: Risk of bacterial grain blast in rice.', es: 'Hojas mojadas prolongadas: Riesgo de tizón bacteriano en arroz.', pt: 'Folhas molhadas por muito tempo: Risco de brusone bacteriana no arroz.', ja: '長時間の葉の濡れ：イネのいもち病発生リスクが高まっています。', sw: 'Maji kwenye majani kwa muda mrefu: Hatari ya magonjwa ya mpunga.', hi: 'पत्ते लंबे समय तक गीले: धान में बैक्टीरियल ब्लास्ट का खतरा।', ta: 'இலைகள் நீண்ட நேரம் நனைந்திருத்தல்: நெற்பயிரில் பிளாஸ்ட் நோய் அபாயம்.', ml: 'ഇലകളിൽ വെള്ളം കെട്ടിനിൽക്കുന്നു: നെല്ലിൽ ബ്ലാസ്റ്റ് രോഗത്തിന് സാധ്യത.' } }
    };

    // Disease Output Translation Helper Dictionary
    const diseaseTranslations = {
        'Tomato Leaf Mold': {
            en: { name: 'Tomato Leaf Mold', symptoms: 'Yellow spots on upper leaf surfaces; olive-green to gray velvety mold growth on leaf undersides.', pesticide: 'Foliar spray of Copper Oxychloride (0.3%) or Mancozeb (0.2%) at 10-day intervals.', fertilizer: 'Reduce nitrogen fertilizers; apply potassium (MOP) to boost plant immunity.', irrigation: 'Drip irrigation only. Avoid overhead watering to minimize leaf wetness.', scheme: 'Integrated Pest Management (IPM) Subsidy' },
            es: { name: 'Moho Foliar del Tomate', symptoms: 'Manchas amarillas en el haz de las hojas; crecimiento de moho aterciopelado de color verde oliva a gris en el envés.', pesticide: 'Aspersión foliar de Oxicloruro de Cobre (0.3%) o Mancozeb (0.2%) cada 10 días.', fertilizer: 'Reducir fertilizantes nitrogenados; aplicar potasio (MOP) para fortalecer defensas.', irrigation: 'Riego por goteo únicamente. Evite riego por aspersión para reducir humedad.', scheme: 'Subsidio para Manejo Integrado de Plagas (MIP)' },
            pt: { name: 'Mofo Foliar do Tomate', symptoms: 'Manchas amarelas na superfície superior das folhas; bolor aveludado verde-oliva a cinza na face inferior.', pesticide: 'Pulverização foliar de Oxicloreto de Cobre (0,3%) ou Mancozeb (0,2%) a cada 10 dias.', fertilizer: 'Reduzir fertilizantes nitrogenados; aplicar potássio (MOP) para imunidade.', irrigation: 'Apenas irrigação gota-a-gota. Evite irrigação aérea para reduzir humidade foliar.', scheme: 'Subsídio para Manejo Integrado de Pragas (MIP)' },
            ja: { name: 'トマト葉かび病', symptoms: '葉の表側に黄色い斑点、裏側にオリーブ緑色から灰色のビロード状のカビが生じる。', pesticide: '塩化銅（0.3%）またはマンコゼブ（0.2%）の葉面散布を10日おきに行う。', fertilizer: '窒素肥料を減らし、植物の免疫を高めるためにカリ肥料（塩化カリウム）を施用する。', irrigation: '点滴灌水のみ。葉の濡れを防ぐため、頭上からの散水は避ける。', scheme: '総合的病害虫管理（IPM）補助金支援制度' },
            sw: { name: 'Kuvu ya Majani ya Nyanya', symptoms: 'Madoa ya manjano juu ya majani; ukungu wa kijivu-kijani chini ya majani.', pesticide: 'Kunyunyizia Copper Oxychloride (0.3%) au Mancozeb (0.2%) kila baada ya siku 10.', fertilizer: 'Punguza mbolea ya nitrojeni; weka potasiamu ili kuongeza kinga ya mmea.', irrigation: 'Umwagiliaji wa matone tu. Epuka kumwagilia juu ili kuzuia unyevu kwenye majani.', scheme: 'Ruzuku ya Kusimamia Wadudu (IPM)' },
            hi: { name: 'टमाटर के पत्ते का फफूंद', symptoms: 'पत्तियों की ऊपरी सतह पर पीले धब्बे; निचले हिस्से पर जैतून-हरे से भूरे रंग के मखमली फफूंद की वृद्धि।', pesticide: 'कॉपर ऑक्सीक्लोराइड (0.3%) या मैनकोजेब (0.2%) का 10 दिनों के अंतराल पर छिड़काव।', fertilizer: 'नाइट्रोजन उर्वरक कम करें; पौधे की प्रतिरोधक क्षमता बढ़ाने के लिए पोटेशियम (MOP) डालें।', irrigation: 'केवल ड्रिप सिंचाई करें। पत्तों के गीलेपन को कम करने के लिए ऊपर से पानी देने से बचें।', scheme: 'एकीकृत कीट प्रबंधन (आईपीएम) सब्सिडी योजना' },
            ta: { name: 'தக்காளி இலை அச்சு நோய்', symptoms: 'இலையின் மேற்புறத்தில் மஞ்சள் புள்ளிகள்; கீழ்ப்புறத்தில் ஆலிவ்-பச்சை முதல் சாம்பல் நிற வெல்வெட் போன்ற பூஞ்சை வளர்ச்சி.', pesticide: '10 நாட்கள் இடைவெளியில் செப்பு ஆக்ஸிகுளோரைடு (0.3%) அல்லது மான்கோசெப் (0.2%) இலைகளில் தெளிக்கவும்.', fertilizer: 'நைட்ரஜன் உரங்களைக் குறைக்கவும்; பயிர் நோய் எதிர்ப்பு சக்தியை அதிகரிக்க பொட்டாசியம் (MOP) இடவும்.', irrigation: 'சொட்டு நீர் பாசனம் மட்டுமே. இலை ஈரப்பதத்தை குறைக்க பயிர் மேல் நீர் தெளிப்பதைத் தவிர்க்கவும்.', scheme: 'ஒருங்கிணைந்த பூச்சி மேலாண்மை (IPM) மானியம்' },
            ml: { name: 'തക്കാളിയിലെ പൂപ്പൽബാധ (ലീഫ് മോൾഡ്)', symptoms: 'ഇലയുടെ മുകൾഭാഗത്ത് മഞ്ഞപ്പുള്ളികൾ; അടിഭാഗത്ത് ഒലീവ് പച്ചയോ ചാരനിറമോ ഉള്ള പൂപ്പൽ വളർച്ച.', pesticide: 'കോപ്പർ ഓക്സിക്ലോറൈഡ് (0.3%) അല്ലെങ്കിൽ മാങ്കോസെബ് (0.2%) 10 ദിവസത്തെ ഇടവേളകളിൽ തളിക്കുക.', fertilizer: 'നൈട്രജൻ വളങ്ങൾ കുറയ്ക്കുക; ചെടിയുടെ രോഗപ്രതിരോധ ശേഷി കൂട്ടാൻ പൊട്ടാസ്യം (MOP) പ്രയോഗിക്കുക.', irrigation: 'തുള്ളിനന മാത്രം നൽകുക. ഇലകൾ നനയുന്നത് ഒഴിവാക്കാൻ മുകളിൽ നിന്നും വെള്ളമൊഴിക്കുന്നത് ഒഴിവാക്കുക.', scheme: 'സംയോജിത കീടനിയന്ത്രണ (IPM) സബ്‌സിഡി പദ്ധതി' }
        },
        'Rice Blast': {
            en: { name: 'Rice Blast', symptoms: 'Spindle-shaped lesions with grayish centers and brown borders on leaves and collars.', pesticide: 'Spray Tricyclazole 75 WP @ 0.6 g/L or Carbendazim @ 1 g/L of water.', fertilizer: 'Split nitrogen application into 4 doses; do not apply excessive nitrogen during cloud cover.', irrigation: 'Keep field submerged in 2-5cm of water during infection peak. Avoid water stress.', scheme: 'PM Fasal Bima Yojana (Crop Insurance Protection)' },
            es: { name: 'Brusone del Arroz (Piricularia)', symptoms: 'Lesiones en forma de huso con centros grisáceos y bordes marrones en las hojas.', pesticide: 'Rociar Triciclazol 75 WP @ 0.6 g/L o Carbendazima @ 1 g/L de agua.', fertilizer: 'Divida el nitrógeno en 4 dosis; no aplique exceso bajo cielos nublados.', irrigation: 'Mantener inundación de 2-5 cm en pico de infección. Evite estrés hídrico.', scheme: 'Seguro de Protección de Cultivos PMFBY' },
            pt: { name: 'Brusone do Arroz', symptoms: 'Lesões em forma de fuso com centros acinzentados e bordas marrons nas folhas.', pesticide: 'Pulverizar Triciclazol 75 WP @ 0,6 g/L ou Carbendazim @ 1 g/L de água.', fertilizer: 'Dividir a aplicação de nitrogênio em 4 doses; evitar excesso sob tempo nublado.', irrigation: 'Manter inundação de 2-5 cm no pico da infecção. Evitar estresse hídrico.', scheme: 'Seguro de Proteção de Cultivos PMFBY' },
            ja: { name: 'イネいもち病', symptoms: '葉や葉の付け根に、中心部が灰白色で縁が茶色の紡錘形の病斑が生じる。', pesticide: 'トリシクラゾール75 WP（水1Lあたり0.6g）またはカルベンダジム（水1Lあたり1g）を散布する。', fertilizer: '窒素施肥を4回に分施する。曇天時の過剰施肥は避ける。', irrigation: '感染ピーク時は水深2〜5cmの湛水状態を維持する。水ストレスを避ける。', scheme: '作物災害保険保護制度（PMFBY）' },
            sw: { name: 'Ugonjwa wa Mlipuko wa Mpunga (Blast)', symptoms: 'Madoa yenye umbo la kusokotwa yenye katikati ya kijivu na mipaka ya kahawia kwenye majani.', pesticide: 'Puliza Tricyclazole 75 WP @ 0.6 g/L au Carbendazim @ 1 g/L ya maji.', fertilizer: 'Gawanya nitrojeni katika vipimo 4; usiweke nitrojeni nyingi wakati wa mawingu.', irrigation: 'Weka shamba likiwa na maji ya urefu wa sentimita 2-5 wakati ugonjwa umepamba moto.', scheme: 'Bima ya Mazao ya Serikali (PMFBY)' },
            hi: { name: 'धान का ब्लास्ट रोग', symptoms: 'पत्तियों पर भूरे किनारों और धूसर केंद्रों वाले धुरी के आकार के धब्बे।', pesticide: 'ट्राइसाइक्लाजोल 75 डब्ल्यूपी @ 0.6 ग्राम/लीटर या कार्बेन्डाजिम @ 1 ग्राम/लीटर पानी का छिड़काव करें।', fertilizer: 'नाइट्रोजन को 4 खुराकों में बांट कर डालें; बादलों के मौसम में अत्यधिक नाइट्रोजन न डालें।', irrigation: 'संक्रमण के दौरान खेत में 2-5 सेमी पानी भरकर रखें। पानी की कमी न होने दें।', scheme: 'प्रधानमंत्री फसल बीमा योजना (फसल सुरक्षा बीमा)' },
            ta: { name: 'நெல் குலை நோய் (பிளாஸ்ட்)', symptoms: 'இலைகளில் சாம்பல் நிற மையமும் பழுப்பு நிற ஓரமும் கொண்ட கதிர் வடிவிலான புள்ளிகள்.', pesticide: 'டிரைசைக்ளசோல் 75 WP ஐ லிட்டருக்கு 0.6 கிராம் அல்லது கார்பெண்டசிம் ஐ லிட்டருக்கு 1 கிராம் அளவில் தெளிக்கவும்.', fertilizer: 'நைட்ரஜனை 4 தவணைகளாக பிரித்து இடவும்; மேகமூட்டமான காலங்களில் அதிக நைட்ரஜன் இட வேண்டாம்.', irrigation: 'நோய் தாக்கம் அதிகமாக இருக்கும் போது வயலில் 2-5 செ.மீ தண்ணீர் இருக்குமாறு பார்த்துக்கொள்ளவும்.', scheme: 'பிரதான் மந்திரி பயிர் காப்பீட்டுத் திட்டம் (PMFBY)' },
            ml: { name: 'നെല്ലിലെ അഗ്നിവസ്തു രോഗം (ബ്ലാസ്റ്റ്)', symptoms: 'ഇലകളിൽ നടുഭാഗം ചാരനിറത്തിലും വശങ്ങൾ തവിട്ടുനിറത്തിലുമുള്ള കതിർ രൂപത്തിലുള്ള പുള്ളികൾ.', pesticide: 'ട്രൈസൈക്ലാസോൾ 75 WP ലിറ്ററിന് 0.6 ഗ്രാം അല്ലെങ്കിൽ കാർബെൻഡാസിം ലിറ്ററിന് 1 ഗ്രാം എന്ന അളവിൽ തളിക്കുക.', fertilizer: 'നൈട്രജൻ വളപ്രയോഗം 4 തവണയായി വിഭജിക്കുക; മേഘാവൃതമായ അന്തരീക്ഷത്തിൽ അമിത വളപ്രയോഗം ഒഴിവാക്കുക.', irrigation: 'രോഗബാധയുള്ള സമയങ്ങളിൽ പാടത്ത് 2-5 സെ.മീ ഉയരത്തിൽ വെള്ളം കെട്ടിനിർത്തുക. ജലക്ഷാമം ഒഴിവാക്കുക.', scheme: 'പ്രധാനമന്ത്രി ഫസൽ ബീമാ യോജന (വിള ഇൻഷുറൻസ് പദ്ധതി)' }
        },
        'Potato Late Blight': {
            en: { name: 'Potato Late Blight', symptoms: 'Water-soaked spots turning dark brown; white cottony fungal growth on leaf margins under humid conditions.', pesticide: 'Preventative spray of Mancozeb (0.25%) followed by Metalaxyl+Mancozeb (0.2%) if infection spreads.', fertilizer: 'Increase potash application; ensure balanced N:P:K ratios (120:60:120 kg/ha).', irrigation: 'Avoid watering in late afternoons; irrigate early morning so leaves dry quickly.', scheme: 'National Horticulture Mission (NHM) Disease Control Assistance' },
            es: { name: 'Tizón Tardío de la Patata', symptoms: 'Manchas acuosas que se tornan marrón oscuro; moho algodonoso blanco en bordes de hojas húmedas.', pesticide: 'Riego preventivo de Mancozeb (0.25%) seguido de Metalaxil+Mancozeb (0.2%) si se extiende.', fertilizer: 'Aumentar aplicación de potasa; asegurar NPK balanceado (120:60:120 kg/ha).', irrigation: 'Evite riego por las tardes; riegue temprano por la mañana para que las hojas sequen rápido.', scheme: 'Asistencia de Control de Enfermedades de la Misión Nacional de Horticultura' },
            pt: { name: 'Requeima da Batata', symptoms: 'Manchas embebidas em água tornando-se marrom-escuras; bolor branco nas margens em condições húmidas.', pesticide: 'Pulverização preventiva de Mancozeb (0,25%) seguida por Metalaxil+Mancozeb (0,2%) se espalhar.', fertilizer: 'Aumentar a aplicação de potássio; garantir proporções NPK balanceadas.', irrigation: 'Evitar rega no final da tarde; irrigar de manhã cedo para as folhas secarem rapidamente.', scheme: 'Assistência de Controle de Doenças da Missão Nacional de Horticultura' },
            ja: { name: 'ジャガイモ疫病', symptoms: '水浸状の斑点が暗褐色に変化する。多湿環境では葉の縁に白い綿状のカビが生じる。', pesticide: 'マンコゼブ（0.25%）の予防散布を行い、感染拡大時はメタラキシル+マンコゼブ（0.2%）を散布。', fertilizer: 'カリ（加里）の施用量を増やす。バランスの取れたN:P:K比（120:60:120 kg/ha）を確保する。', irrigation: '夕方の散水を避ける。葉がすぐに乾くよう、早朝に灌水を行う。', scheme: '国立園芸ミッション（NHM）病害管理支援対策' },
            sw: { name: 'Ugonjwa wa Madoa ya Viazi (Late Blight)', symptoms: 'Madoa ya majimaji yanayobadilika kuwa kahawia; ukungu mweupe pembezoni mwa majani kukiwa na unyevu.', pesticide: 'Kunyunyizia Mancozeb (0.25%) kama kinga, kisha Metalaxyl+Mancozeb (0.2%) ugonjwa ukisambaa.', fertilizer: 'Ongeza mbolea ya potasiamu; hakikisha uwiano mzuri wa N:P:K (120:60:120 kg/ha).', irrigation: 'Epuka kumwagilia jioni; mwagilia asubuhi na mapema ili majani yakauke haraka.', scheme: 'Msaada wa Kudhibiti Magonjwa wa Kitaifa wa Kilimo cha Bustani' },
            hi: { name: 'आलू का लेट ब्लाइट रोग', symptoms: 'पानी से भीगे हुए धब्बे जो गहरे भूरे रंग के हो जाते हैं; नम परिस्थितियों में पत्ती के किनारों पर सफेद फफूंद।', pesticide: 'मैनकोजेब (0.25%) का निवारक छिड़काव, संक्रमण फैलने पर मेटालैक्सिल+मैनकोजेब (0.2%) का उपयोग करें।', fertilizer: 'पोटाश का प्रयोग बढ़ाएं; संतुलित एन:पी:के अनुपात (120:60:120 किलोग्राम/हेक्टेयर) सुनिश्चित करें।', irrigation: 'शाम को पानी देने से बचें; सुबह जल्दी सिंचाई करें ताकि पत्तियां जल्दी सूख जाएं।', scheme: 'राष्ट्रीय बागवानी मिशन (एनएचएम) रोग नियंत्रण सहायता' },
            ta: { name: 'உருளைக்கிழங்கு லேட் பிளைட் நோய்', symptoms: 'நனைந்த புள்ளிகள் கரும்பழுப்பு நிறமாக மாறுதல்; ஈரப்பதமான காலங்களில் இலை ஓரங்களில் வெண்மை நிற பூஞ்சை வளர்ச்சி.', pesticide: 'முன்னெச்சரிக்கையாக மான்கோசெப் (0.25%) தெளிக்கவும், பரவினால் மெட்டாலாக்ஸில+மான்கோசெப் (0.2%) தெளிக்கவும்.', fertilizer: 'பொட்டாஷ் உரமிடலை அதிகரிக்கவும்; சமச்சீர் N:P:K விகிதத்தை (120:60:120 kg/ha) உறுதி செய்யவும்.', irrigation: 'மாலை நேரங்களில் நீர் பாடுவதைத் தவிர்க்கவும்; இலைகள் விரைவாக உலர அதிகாலையில் பாசனம் செய்யவும்.', scheme: 'தேசிய தோட்டக்கலை இயக்கம் (NHM) நோய் கட்டுப்பாட்டு உதவி' },
            ml: { name: 'ഉരുളക്കിഴങ്ങിലെ ലേറ്റ് ബ്ലൈറ്റ് രോഗം', symptoms: 'നനഞ്ഞ പുള്ളികൾ തവിട്ടുനിറമാകുന്നു; ഈർപ്പമുള്ള അന്തരീക്ഷത്തിൽ ഇലകളുടെ വശങ്ങളിൽ വെളുത്ത പൂപ്പൽ വളർച്ച.', pesticide: 'പ്രതിരോധമായി മാങ്കോസെബ് (0.25%) തളിക്കുക, രോഗം പടരുകയാണെങ്കിൽ മെറ്റാലാക്സിൽ+മാങ്കോസെബ് (0.2%) പ്രയോഗിക്കുക.', fertilizer: 'പൊട്ടാഷ് വളപ്രയോഗം വർദ്ധിപ്പിക്കുക; സന്തുലിത N:P:K അനുപാതം (120:60:120 kg/ha) ഉറപ്പാക്കുക.', irrigation: 'വൈകുന്നേരങ്ങളിൽ നനയ്ക്കുന്നത് ഒഴിവാക്കുക; ഇലകൾ പെട്ടെന്ന് ഉണങ്ങാൻ അതിരാവിലെ നനയ്ക്കുക.', scheme: 'ദേശീയ ഹോർട്ടികൾച്ചർ മിഷൻ (NHM) രോഗ നിയന്ത്രണ സഹായ പദ്ധതി' }
        },
        'Tomato Yellow Leaf Curl': {
            en: { name: 'Tomato Yellow Leaf Curl', symptoms: 'Upward curling and yellowing of leaf margins; stunted plant growth and reduced fruit set.', pesticide: 'Spray Imidacloprid (0.3 ml/L) to control Whiteflies, the insect vector.', fertilizer: 'Apply micronutrient sprays (Zinc, Boron) to stimulate vegetative growth recovery.', irrigation: 'Maintain regular watering. Mulch soil to preserve moisture and suppress vectors.', scheme: 'National Agricultural Development Scheme (RKVY)' }
        },
        'Rice Bacterial Blight': {
            en: { name: 'Rice Bacterial Blight', symptoms: 'Wavy yellow-to-white stripes along leaf margins starting from tips; bacterial ooze droplets on leaves.', pesticide: 'Agrimycin-100 (0.01%) + Copper Oxychloride (0.2%) spray; avoid chemical over-spraying.', fertilizer: 'Postpone nitrogen application until disease is checked; apply calcium carbonate.', irrigation: 'Drain the field for 3-4 days to arrest bacterial multiplication in stagnant water.', scheme: 'State Krishi Mechanisation Schemes (Pump subsidies)' }
        }
    };

    // Fill missing languages with English fallback
    Object.keys(diseaseTranslations).forEach(disName => {
        const disObj = diseaseTranslations[disName];
        ['es', 'pt', 'ja', 'sw', 'hi', 'ta', 'ml'].forEach(lang => {
            if (!disObj[lang]) {
                disObj[lang] = JSON.parse(JSON.stringify(disObj.en));
            }
        });
    });

    const suggestionsData = {
        en: { sugg1: "Tomato leaves turning yellow", sugg2: "Rice leaf spots" },
        es: { sugg1: "Hojas de tomate amarillentas", sugg2: "Manchas foliares en el arroz" },
        pt: { sugg1: "Folhas de tomate amarelando", sugg2: "Manchas nas folhas de arroz" },
        ja: { sugg1: "トマトの葉が黄色くなる", sugg2: "イネの葉に斑点" },
        sw: { sugg1: "Majani ya nyanya yanageuka manjano", sugg2: "Madoa kwenye majani ya mpunga" },
        hi: { sugg1: "टमाटर की पत्तियां पीली होना", sugg2: "धान की पत्ती पर धब्बे" },
        ta: { sugg1: "தக்காளி இலைகள் மஞ்சள் நிறமாவது", sugg2: "நெல் இலையில் புள்ளிகள்" },
        ml: { sugg1: "തക്കാളിയിലകൾ മഞ്ഞനിറമാകുന്നു", sugg2: "നെല്ലിലയിലെ പുള്ളികൾ" }
    };

    const voicePromptPresets = {
        en: "My potato leaves are getting large brown spots with white mold around the edges.",
        es: "¿Por qué hay manchas marrones con moho blanco en las hojas de mi patata?",
        pt: "As folhas do meu arroz estão com lesões em forma de fuso e bordas marrons.",
        ja: "ジャガイモの葉の縁に白いカビを伴う大きな茶色の斑点があります。",
        sw: "Mbona majani ya nyanya yangu yana madoa ya manjano na ukungu wa kijivu?",
        hi: "आलू की पत्तियों पर काले धब्बे और सफेद फफूंद दिखाई दे रहे हैं।",
        ta: "நெல் இலையில் பழுப்பு நிற புள்ளிகள் உள்ளன, இதற்கு என்ன மருந்து தெளிக்க வேண்டும்?",
        ml: "തക്കാളിയിലയിൽ മഞ്ഞ കുത്തുകൾ കാണുന്നു, ഇത് ഇലപ്പുള്ളി രോഗമാണോ?"
    };

    // ----------------------------------------------------
    // 3. API CLIENT (Backend server synchronization)
    // ----------------------------------------------------
    let cachedDiseases = [];
    let cachedSchemes = [];
    let cachedQueries = [];

    // Helper to display any query result directly onto the Farmer Portal dashboard cards
    function displayQueryOnDashboard(q) {
        if (!q) return;

        const isEscalated = q.status === 'Escalated';
        const dict = translations[currentLanguage] || translations.en;
        
        let dispDisease = q.diseaseName;
        let dispPest = q.pesticide;
        let dispFert = q.fertilizer;
        let dispIrr = q.irrigation;

        // If it's resolved but not overridden, translate dynamically using local dictionary
        if (diseaseTranslations[q.diseaseKey] && !q.officerResponse && q.status !== 'Escalated') {
            const transObj = diseaseTranslations[q.diseaseKey][currentLanguage];
            dispDisease = transObj.name;
            dispPest = transObj.pesticide;
            dispFert = transObj.fertilizer;
            dispIrr = transObj.irrigation;
        }

        document.getElementById('out-disease').textContent = dispDisease;
        
        let symptomsText = "Symptoms matching query details.";
        if (diseaseTranslations[q.diseaseKey]) {
            symptomsText = diseaseTranslations[q.diseaseKey][currentLanguage].symptoms;
        }
        document.getElementById('out-disease-desc').textContent = isEscalated 
            ? "AI confidence low. Escalated to extension officer." 
            : symptomsText;
        
        const confidenceWrapper = document.getElementById('disease-confidence-wrapper');
        const confidenceFill = document.getElementById('disease-confidence-fill');
        const confidenceText = document.getElementById('disease-confidence-text');
        
        confidenceWrapper.style.display = 'block';
        confidenceFill.style.width = `${q.confidence}%`;
        confidenceText.style.display = 'block';
        confidenceText.textContent = `Confidence: ${q.confidence}%`;

        if (q.confidence >= 85) confidenceFill.style.backgroundColor = 'var(--success)';
        else if (q.confidence >= 70) confidenceFill.style.backgroundColor = 'var(--warning)';
        else confidenceFill.style.backgroundColor = 'var(--danger)';

        document.getElementById('out-pesticide').textContent = dispPest;
        document.getElementById('out-fertilizer').textContent = dispFert;
        document.getElementById('out-irrigation').textContent = dispIrr;

        // Parse weather alert parts
        const weatherAlertParts = q.weatherAlert.split(' - ');
        if (weatherAlertParts.length > 1) {
            document.getElementById('out-weather').textContent = weatherAlertParts[0];
            document.getElementById('out-weather-desc').textContent = weatherAlertParts[1];
        } else {
            document.getElementById('out-weather').textContent = "Weather Forecast";
            document.getElementById('out-weather-desc').textContent = q.weatherAlert;
        }

        // Scheme Details
        document.getElementById('out-scheme').textContent = q.schemeName;
        const matchedScheme = cachedSchemes.find(s => s.name === q.schemeName);
        if (matchedScheme) {
            document.getElementById('out-scheme-desc').innerHTML = `${matchedScheme.benefit} <a href="${matchedScheme.link}" target="_blank" style="color:var(--primary-color); font-weight:600; text-decoration:underline;">Link</a>`;
        } else {
            document.getElementById('out-scheme-desc').textContent = "Scheme link and benefit guidance active.";
        }

        // Display panels and banners
        if (isEscalated) {
            document.getElementById('escalation-banner').style.display = 'flex';
            document.getElementById('feedback-panel').style.display = 'none';
        } else {
            document.getElementById('escalation-banner').style.display = 'none';
            document.getElementById('feedback-panel').style.display = 'flex';
            document.getElementById('fb-yes').classList.remove('active');
            document.getElementById('fb-no').classList.remove('active');
            document.getElementById('fb-comment').value = '';
            
            if (q.feedback) {
                if (q.feedback === 'yes') document.getElementById('fb-yes').classList.add('active');
                if (q.feedback === 'no') document.getElementById('fb-no').classList.add('active');
                document.getElementById('fb-comment').value = q.feedbackComment || '';
            }
        }

        // Update Crop image preview
        const previewContainer = document.getElementById('uploaded-preview-container');
        const previewImg = document.getElementById('uploaded-preview');
        if (q.imgUrl) {
            previewImg.src = q.imgUrl;
            previewContainer.style.display = 'block';
        } else {
            previewContainer.style.display = 'none';
        }
    }

    // Load all data from API endpoints
    async function loadBackendData() {
        try {
            const [disRes, schRes, qRes] = await Promise.all([
                fetch('/api/diseases'),
                fetch('/api/schemes'),
                fetch('/api/queries')
            ]);
            
            cachedDiseases = await disRes.json();
            cachedSchemes = await schRes.json();
            cachedQueries = await qRes.json();

            // Cache locally as fallback
            localStorage.setItem('krishi_diseases', JSON.stringify(cachedDiseases));
            localStorage.setItem('krishi_schemes', JSON.stringify(cachedSchemes));
            localStorage.setItem('krishi_queries', JSON.stringify(cachedQueries));
        } catch (err) {
            console.warn("API server unavailable, loading cached fallback datasets:", err);
            // Fallback load
            cachedDiseases = JSON.parse(localStorage.getItem('krishi_diseases')) || [];
            cachedSchemes = JSON.parse(localStorage.getItem('krishi_schemes')) || [];
            cachedQueries = JSON.parse(localStorage.getItem('krishi_queries')) || [];
        }

        renderHistoryList();
        renderOfficerTickets();
        renderDatabaseTable();

        // Auto-display the most recent query details on the dashboard
        if (cachedQueries.length > 0 && currentInquiryStatus === 'idle') {
            displayQueryOnDashboard(cachedQueries[0]);
        }
    }

    // Dynamic state parameters
    let currentLanguage = localStorage.getItem('krishi_lang') || 'en';
    let selectedNodeId = null;
    let selectedImageSrc = '';
    let selectedCropType = 'tomato';
    let currentInquiryStatus = 'idle';

    // AI prompt statistics
    let aiPromptSystem = "You are Krishi Officer AI, a smart advisory bot. Use local datasets and weather variables to diagnose diseases and recommend pesticides, NPK ratios, irrigation, and subsidies.";
    let aiTemperature = 0.2;
    let aiTokensUsed = 5140;

    const langSelect = document.getElementById('context-language');
    langSelect.value = currentLanguage;

    // Populate dynamic translation values
    function translateUI(lang) {
        currentLanguage = lang;
        localStorage.setItem('krishi_lang', lang);
        document.documentElement.setAttribute('lang', lang);

        const dict = translations[lang] || translations.en;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                const icon = el.querySelector('i');
                if (icon) {
                    el.innerHTML = '';
                    el.appendChild(icon);
                    el.appendChild(document.createTextNode(' ' + dict[key]));
                } else {
                    el.textContent = dict[key];
                }
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) {
                el.setAttribute('placeholder', dict[key]);
            }
        });

        const suggestions = suggestionsData[lang] || suggestionsData.en;
        const sugg1 = document.getElementById('sugg-link-1');
        const sugg2 = document.getElementById('sugg-link-2');
        if (sugg1 && sugg2) {
            sugg1.textContent = suggestions.sugg1;
            sugg2.textContent = suggestions.sugg2;
        }

        const voiceStatus = document.getElementById('voice-status');
        if (voiceStatus && voiceStatus.textContent.includes('record')) {
            voiceStatus.textContent = dict.voice_status_ready;
        }

        const activeNavPanel = document.querySelector('.nav-item.active').getAttribute('data-panel');
        const viewTitle = document.getElementById('view-title');
        if (activeNavPanel === 'farmer-panel') viewTitle.textContent = dict.view_farmer_title;
        else if (activeNavPanel === 'officer-panel') viewTitle.textContent = dict.nav_officer;
        else if (activeNavPanel === 'diagram-panel') viewTitle.textContent = dict.nav_architecture;
        else if (activeNavPanel === 'db-panel') viewTitle.textContent = dict.nav_kb;

        if (selectedNodeId) {
            loadNodeDetails(selectedNodeId);
        }

        renderHistoryList();
        renderOfficerTickets();
    }

    langSelect.addEventListener('change', (e) => {
        translateUI(e.target.value);
    });

    // Populate country selector location routes
    const countrySelect = document.getElementById('context-country');
    const locationSelect = document.getElementById('context-location');

    function populateLocations(countryCode) {
        locationSelect.innerHTML = '';
        const countryData = countryLocations[countryCode] || countryLocations.in;
        
        countryData.locations.forEach(loc => {
            const opt = document.createElement('option');
            opt.value = loc.id;
            opt.textContent = loc.name;
            locationSelect.appendChild(opt);
        });

        updateWeatherOutput();
    }

    countrySelect.addEventListener('change', (e) => {
        populateLocations(e.target.value);
    });

    function updateWeatherOutput() {
        const locationVal = locationSelect.value;
        let weatherKey = null;
        Object.keys(countryLocations).forEach(cc => {
            const locObj = countryLocations[cc].locations.find(l => l.id === locationVal);
            if (locObj) weatherKey = locObj.weatherKey;
        });

        if (weatherKey && weatherMockData[weatherKey]) {
            const weatherObj = weatherMockData[weatherKey];
            const alertText = weatherObj.alert[currentLanguage] || weatherObj.alert.en;
            
            document.getElementById('out-weather').textContent = `${weatherObj.condition} (${weatherObj.temp})`;
            document.getElementById('out-weather-desc').textContent = alertText;
        } else {
            const dict = translations[currentLanguage] || translations.en;
            document.getElementById('out-weather').textContent = dict.weather_no_alert;
            document.getElementById('out-weather-desc').textContent = dict.weather_desc;
        }
    }

    locationSelect.addEventListener('change', updateWeatherOutput);
    document.getElementById('context-season').addEventListener('change', updateWeatherOutput);

    // Voice query SpeechRecognition & Mock Preset system
    const micTrigger = document.getElementById('mic-trigger');
    const voiceStatus = document.getElementById('voice-status');
    const voiceTranscriptPreview = document.getElementById('voice-transcript-preview');
    let voiceRecordingState = false;

    const langMap = {
        en: 'en-US',
        es: 'es-ES',
        pt: 'pt-BR',
        ja: 'ja-JP',
        sw: 'sw-KE',
        hi: 'hi-IN',
        ta: 'ta-IN',
        ml: 'ml-IN'
    };

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
    }

    micTrigger.addEventListener('click', () => {
        const dict = translations[currentLanguage] || translations.en;

        if (voiceRecordingState) {
            voiceRecordingState = false;
            micTrigger.classList.remove('recording');
            if (recognition) {
                try {
                    recognition.stop();
                } catch(e) {}
            }
            voiceStatus.textContent = dict.voice_status_success;
        } else {
            voiceRecordingState = true;
            micTrigger.classList.add('recording');
            voiceStatus.textContent = dict.voice_status_listening;
            voiceTranscriptPreview.style.display = 'none';

            if (recognition) {
                recognition.lang = langMap[currentLanguage] || 'en-US';
                
                recognition.onresult = (event) => {
                    if (event.results && event.results[0]) {
                        const transcript = event.results[0][0].transcript;
                        voiceTranscriptPreview.textContent = `"${transcript}"`;
                        voiceTranscriptPreview.style.display = 'block';
                        triggerInquiryProcessing(transcript, `Voice Query (${currentLanguage.toUpperCase()})`);
                        voiceRecordingState = false;
                        micTrigger.classList.remove('recording');
                        voiceStatus.textContent = dict.voice_status_success;
                    }
                };

                recognition.onerror = (event) => {
                    console.warn("Speech recognition error, using mock fallback:", event.error);
                    runMockSpeechFallback();
                };

                recognition.onend = () => {
                    if (voiceRecordingState) {
                        runMockSpeechFallback();
                    }
                };

                try {
                    recognition.start();
                } catch (e) {
                    console.warn("Speech recognition start failed, using mock fallback:", e);
                    runMockSpeechFallback();
                }
            } else {
                // Default fallback if browser Speech API is unavailable (e.g. non-Chrome)
                setTimeout(() => {
                    if (voiceRecordingState) {
                        runMockSpeechFallback();
                    }
                }, 2500);
            }
        }
    });

    function runMockSpeechFallback() {
        const dict = translations[currentLanguage] || translations.en;
        voiceRecordingState = false;
        micTrigger.classList.remove('recording');
        voiceStatus.textContent = dict.voice_status_success;

        const transcript = voicePromptPresets[currentLanguage] || voicePromptPresets.en;
        voiceTranscriptPreview.textContent = `"${transcript}"`;
        voiceTranscriptPreview.style.display = 'block';

        triggerInquiryProcessing(transcript, `Voice Query (${currentLanguage.toUpperCase()})`);
    }

    // Custom text submit
    const textQuerySubmit = document.getElementById('text-query-submit');
    const textQueryInput = document.getElementById('text-query-input');

    textQuerySubmit.addEventListener('click', () => {
        const query = textQueryInput.value.trim();
        if (!query) {
            showToast("Write custom query text", "warning");
            return;
        }
        triggerInquiryProcessing(query, 'Text Query');
    });

    textQueryInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            textQuerySubmit.click();
        }
    });

    // Image Upload & dynamic file POST to API
    const imageUploader = document.getElementById('image-uploader');
    const imageFileInput = document.getElementById('image-file-input');
    const previewContainer = document.getElementById('uploaded-preview-container');
    const previewImg = document.getElementById('uploaded-preview');
    const scannerLine = document.getElementById('scanner-line');
    const sampleCards = document.querySelectorAll('.sample-image-card');

    imageUploader.addEventListener('click', () => {
        imageFileInput.click();
    });

    imageFileInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file) {
            // Upload to backend upload API
            const formData = new FormData();
            formData.append('file', file);
            
            previewImg.src = URL.createObjectURL(file);
            previewContainer.style.display = 'block';
            scannerLine.style.display = 'block';
            imageUploader.style.pointerEvents = 'none';
            
            try {
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData
                });
                const resData = await response.json();
                
                selectedImageSrc = resData.img_url;
                
                scannerLine.style.display = 'none';
                imageUploader.style.pointerEvents = 'auto';
                
                const dict = translations[currentLanguage] || translations.en;
                showToast(dict.toast_scan_complete, "info");
                triggerInquiryProcessing(`Uploaded custom leaf photo: ${file.name}`, 'Crop Image Upload', 'Tomato Leaf Mold');
            } catch (err) {
                console.error("Upload failed", err);
                scannerLine.style.display = 'none';
                imageUploader.style.pointerEvents = 'auto';
                showToast("File upload failed, running offline scanning...", "error");
                
                // Fallback scan
                selectedImageSrc = 'assets/tomato_leaf_mold.jpg';
                triggerInquiryProcessing(`Custom crop leaf scanning`, 'Crop Image Upload', 'Tomato Leaf Mold');
            }
        }
    });

    sampleCards.forEach(card => {
        card.addEventListener('click', () => {
            const imgPath = card.getAttribute('data-img');
            const diseaseName = card.getAttribute('data-disease');
            const crop = card.getAttribute('data-crop');
            
            selectedImageSrc = imgPath;
            selectedCropType = crop;
            
            inputMethods.forEach(m => m.classList.remove('active'));
            document.querySelector('[data-method="image"]').classList.add('active');
            
            triggerImageScan(`Sample Leaf Scan: ${crop} leaf diagnostic`, diseaseName);
        });
    });

    function triggerImageScan(queryText, expectedDisease) {
        const dict = translations[currentLanguage] || translations.en;
        
        previewImg.src = selectedImageSrc;
        previewContainer.style.display = 'block';
        scannerLine.style.display = 'block';
        imageUploader.style.pointerEvents = 'none';

        highlightSvgConnector('connector-f-i', true);
        highlightSvgNode('node-image-query', true);
        
        setTimeout(() => {
            scannerLine.style.display = 'none';
            imageUploader.style.pointerEvents = 'auto';
            showToast(dict.toast_scan_complete, "info");
            
            triggerInquiryProcessing(queryText, 'Crop Image Upload', expectedDisease);
        }, 2200);
    }

    // ----------------------------------------------------
    // 9. CENTRAL TIMELINE PROCESSING & POST QUERY
    // ----------------------------------------------------
    function triggerInquiryProcessing(queryText, type, overrideDisease = null) {
        const processingBanner = document.getElementById('processing-banner');
        const processingStep = document.getElementById('processing-step');
        const outputsGrid = document.querySelector('.outputs-grid');
        const feedbackPanel = document.getElementById('feedback-panel');
        const escalationBanner = document.getElementById('escalation-banner');
        const dict = translations[currentLanguage] || translations.en;

        outputsGrid.style.opacity = '0.4';
        outputsGrid.style.pointerEvents = 'none';
        processingBanner.style.display = 'flex';
        feedbackPanel.style.display = 'none';
        escalationBanner.style.display = 'none';
        currentInquiryStatus = 'processing';

        resetSvgHighlights();
        
        if (type.includes('Text')) {
            highlightSvgConnector('connector-f-t', true);
            highlightSvgConnector('connector-t-c', true);
            highlightSvgNode('node-text-query', true);
        } else if (type.includes('Voice')) {
            highlightSvgConnector('connector-f-v', true);
            highlightSvgConnector('connector-v-c', true);
            highlightSvgNode('node-voice-query', true);
        } else {
            highlightSvgConnector('connector-f-i', true);
            highlightSvgConnector('connector-i-c', true);
            highlightSvgNode('node-image-query', true);
        }
        highlightSvgNode('node-ai-advisory', true);

        processingStep.textContent = dict.process_step_1;
        
        setTimeout(() => {
            if (type.includes('Image')) {
                highlightSvgConnector('connector-c-disease', true);
                highlightSvgNode('node-disease-model', true);
                processingStep.textContent = dict.process_step_2;
            } else {
                highlightSvgConnector('connector-c-llm', true);
                highlightSvgNode('node-gemini-llm', true);
                processingStep.textContent = dict.process_step_3;
            }
            aiTokensUsed += Math.floor(Math.random() * 150) + 60;

            setTimeout(() => {
                highlightSvgConnector('connector-c-weather', true);
                highlightSvgNode('node-weather-api', true);
                processingStep.textContent = dict.process_step_4;

                setTimeout(() => {
                    highlightSvgConnector('connector-c-decision', true);
                    highlightSvgConnector('connector-loc-d', true);
                    highlightSvgConnector('connector-sea-d', true);
                    highlightSvgConnector('connector-hist-d', true);
                    highlightSvgNode('node-factor-location', true);
                    highlightSvgNode('node-factor-season', true);
                    highlightSvgNode('node-factor-history', true);
                    highlightSvgNode('node-decision-engine', true);
                    processingStep.textContent = dict.process_step_5;

                    setTimeout(() => {
                        processingBanner.style.display = 'none';
                        outputsGrid.style.opacity = '1';
                        outputsGrid.style.pointerEvents = 'auto';
                        currentInquiryStatus = 'idle';

                        compileAndSaveAdvisory(queryText, type, overrideDisease);
                    }, 800);
                }, 800);
            }, 800);
        }, 800);
    }

    async function compileAndSaveAdvisory(queryText, type, overrideDisease) {
        const dict = translations[currentLanguage] || translations.en;
        const countryVal = countrySelect.value;
        const locationVal = locationSelect.value;
        
        const countryText = countrySelect.options[countrySelect.selectedIndex].text;
        const locationText = locationSelect.options[locationSelect.selectedIndex].text;
        const seasonText = document.getElementById('context-season').options[document.getElementById('context-season').selectedIndex].text;

        // Prepare query payload for backend processing
        const newQueryId = 'Q-' + Date.now();
        const newQueryPayload = {
            id: newQueryId,
            queryText: queryText,
            location: `${locationText}, ${countryText}`,
            season: seasonText,
            queryType: type,
            lang: currentLanguage,
            crop: selectedCropType,
            imgUrl: selectedImageSrc,
            diseaseKey: overrideDisease
        };

        let advisory = null;
        try {
            const response = await fetch('/api/queries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newQueryPayload)
            });
            if (response.ok) {
                const resData = await response.json();
                advisory = resData.advisory;
            }
        } catch (err) {
            console.warn("Backend API unavailable, running client-side offline advisory fallback:", err);
        }

        // --- OFFLINE FALLBACK ---
        if (!advisory) {
            let weatherKey = null;
            Object.keys(countryLocations).forEach(cc => {
                const locObj = countryLocations[cc].locations.find(l => l.id === locationVal);
                if (locObj) weatherKey = locObj.weatherKey;
            });
            const weatherObj = weatherMockData[weatherKey] || { temp: '25°C', humidity: '60%', condition: 'Cloudy', alert: { en: 'No warning.' } };
            let localWeatherAlert = weatherObj.alert[currentLanguage] || weatherObj.alert.en;

            let queryLower = queryText.toLowerCase();
            let matchedDiseaseKey = 'Tomato Leaf Mold';

            if (overrideDisease) {
                matchedDiseaseKey = overrideDisease;
            } else {
                const diseaseKeys = Object.keys(diseaseTranslations);
                for (const dKey of diseaseKeys) {
                    const searchTerms = diseaseTranslations[dKey].en.symptoms.toLowerCase().split(' ')
                        .concat(diseaseTranslations[dKey].en.name.toLowerCase().split(' '));
                    let matchScore = 0;
                    searchTerms.forEach(word => {
                        if (word.length > 3 && queryLower.includes(word)) matchScore++;
                    });
                    if (matchScore > 2) {
                        matchedDiseaseKey = dKey;
                        break;
                    }
                }
            }

            let confidence = 96;
            if (!overrideDisease) {
                if (queryLower.includes('unknown') || queryLower.includes('weird') || queryLower.includes('morir') || queryLower.length < 15) {
                    confidence = Math.floor(Math.random() * 20) + 48;
                } else {
                    confidence = Math.floor(Math.random() * 15) + 72;
                }
            }

            const dbMatchingDiseaseProfile = cachedDiseases.find(d => d.diseaseName === matchedDiseaseKey);
            const threshold = dbMatchingDiseaseProfile ? dbMatchingDiseaseProfile.thresholdConfidence : 80;
            const isEscalated = confidence < threshold;

            const diseaseObj = diseaseTranslations[matchedDiseaseKey] || diseaseTranslations['Tomato Leaf Mold'];
            const localizedAdvice = diseaseObj[currentLanguage] || diseaseObj.en;

            let selectedSchemeObj = cachedSchemes[0] || { name: 'General Support Scheme', benefit: 'Direct farming aid.', link: 'https://pmkisan.gov.in' };
            if (matchedDiseaseKey.includes('Rice') && cachedSchemes.length > 1) {
                selectedSchemeObj = cachedSchemes[1];
            } else if (matchedDiseaseKey.includes('Potato') && cachedSchemes.length > 3) {
                selectedSchemeObj = cachedSchemes[3];
            }

            advisory = {
                diseaseName: isEscalated ? "Pending expert override" : localizedAdvice.name,
                pesticide: isEscalated ? "Pending expert override" : localizedAdvice.pesticide,
                fertilizer: isEscalated ? "Pending expert override" : localizedAdvice.fertilizer,
                irrigation: isEscalated ? "Pending expert override" : localizedAdvice.irrigation,
                weatherAlert: `${weatherObj.condition} (${weatherObj.temp}) - ${localWeatherAlert}`,
                schemeName: selectedSchemeObj.name,
                schemeBenefit: selectedSchemeObj.benefit,
                schemeLink: selectedSchemeObj.link,
                confidence: confidence,
                status: isEscalated ? 'Escalated' : 'Resolved',
                diseaseKey: matchedDiseaseKey
            };
        }

        // --- RENDER DYNAMIC ADVISORY ---
        const confidence = advisory.confidence;
        const isEscalated = advisory.status === 'Escalated';

        document.getElementById('out-disease').textContent = advisory.diseaseName;
        
        let symptomsText = "Symptoms matching query details.";
        if (diseaseTranslations[advisory.diseaseKey]) {
            symptomsText = diseaseTranslations[advisory.diseaseKey][currentLanguage].symptoms;
        }
        document.getElementById('out-disease-desc').textContent = isEscalated 
            ? "AI confidence low. Escalated to extension officer." 
            : symptomsText;
        
        const confidenceWrapper = document.getElementById('disease-confidence-wrapper');
        const confidenceFill = document.getElementById('disease-confidence-fill');
        const confidenceText = document.getElementById('disease-confidence-text');
        
        confidenceWrapper.style.display = 'block';
        confidenceFill.style.width = `${confidence}%`;
        confidenceText.style.display = 'block';
        confidenceText.textContent = `Confidence: ${confidence}%`;

        if (confidence >= 85) confidenceFill.style.backgroundColor = 'var(--success)';
        else if (confidence >= 70) confidenceFill.style.backgroundColor = 'var(--warning)';
        else confidenceFill.style.backgroundColor = 'var(--danger)';

        document.getElementById('out-pesticide').textContent = advisory.pesticide;
        document.getElementById('out-fertilizer').textContent = advisory.fertilizer;
        document.getElementById('out-irrigation').textContent = advisory.irrigation;

        // Parse weather alert parts
        const weatherAlertParts = advisory.weatherAlert.split(' - ');
        document.getElementById('out-weather').textContent = weatherAlertParts[0];
        document.getElementById('out-weather-desc').textContent = weatherAlertParts[1] || advisory.weatherAlert;

        document.getElementById('out-scheme').textContent = advisory.schemeName;
        document.getElementById('out-scheme-desc').innerHTML = `${advisory.schemeBenefit} <a href="${advisory.schemeLink}" target="_blank" style="color:var(--primary-color); font-weight:600; text-decoration:underline;">Link</a>`;

        // SVGs highlight
        highlightSvgConnector('connector-d-out', true);
        highlightSvgNode('node-out-disease', true);
        highlightSvgNode('node-out-pesticide', true);
        highlightSvgNode('node-out-fertilizer', true);
        highlightSvgNode('node-out-irrigation', true);
        highlightSvgNode('node-out-weather', true);
        highlightSvgNode('node-out-scheme', true);

        // Re-load cache from server
        await loadBackendData();

        if (isEscalated) {
            document.getElementById('escalation-banner').style.display = 'flex';
            highlightSvgConnector('connector-escalate', true);
            highlightSvgNode('node-agri-officer-escalation', true);
            showToast(dict.toast_escalated, "warning");
            
            document.getElementById('svg-node-officer-bg').setAttribute('fill', 'rgba(231,76,60,0.1)');
        } else {
            highlightSvgConnector('connector-d-learning', true);
            highlightSvgNode('node-learning-engine', true);
            
            document.getElementById('feedback-panel').style.display = 'flex';
            document.getElementById('fb-yes').classList.remove('active');
            document.getElementById('fb-no').classList.remove('active');
            document.getElementById('fb-comment').value = '';
            
            showToast(dict.toast_ai_complete, "success");
        }
    }

    // ----------------------------------------------------
    // 10. FEEDBACK LOOP & SUBMISSIONS
    // ----------------------------------------------------
    let activeFeedbackValue = '';
    const fbYes = document.getElementById('fb-yes');
    const fbNo = document.getElementById('fb-no');
    const fbSubmit = document.getElementById('fb-submit');
    const fbComment = document.getElementById('fb-comment');

    fbYes.addEventListener('click', () => {
        fbYes.classList.add('active');
        fbNo.classList.remove('active');
        activeFeedbackValue = 'yes';
    });

    fbNo.addEventListener('click', () => {
        fbNo.classList.add('active');
        fbYes.classList.remove('active');
        activeFeedbackValue = 'no';
    });

    fbSubmit.addEventListener('click', async () => {
        if (!activeFeedbackValue) {
            showToast("Please choose thumbs up or down.", "warning");
            return;
        }
        
        const dict = translations[currentLanguage] || translations.en;
        const latestQuery = cachedQueries[0];
        
        if (latestQuery) {
            try {
                await fetch(`/api/queries/${latestQuery.id}/feedback`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        feedback: activeFeedbackValue,
                        comment: fbComment.value
                    })
                });
            } catch (err) {
                console.error("Feedback submit failed", err);
            }
        }

        const connector = document.getElementById('connector-feedback');
        connector.style.stroke = 'var(--accent-color)';
        connector.style.strokeWidth = '3px';
        
        showToast(dict.toast_feedback, "success");
        document.getElementById('feedback-panel').style.display = 'none';

        // Reload data
        await loadBackendData();

        setTimeout(() => {
            connector.style.stroke = 'var(--primary-color)';
            connector.style.strokeWidth = '2';
        }, 3000);
    });

    // ----------------------------------------------------
    // 11. OFFICER DASHBOARD ENDPOINTS INTEGRATION
    // ----------------------------------------------------
    let selectedTicketId = null;
    let currentOfficerTab = 'escalated'; // 'escalated' or 'resolved'

    function renderOfficerTickets() {
        const container = document.getElementById('tickets-container');
        const badge = document.getElementById('officer-pending-badge');
        const dict = translations[currentLanguage] || translations.en;
        
        const escalated = cachedQueries.filter(q => q.status === 'Escalated');
        const resolved = cachedQueries.filter(q => q.status === 'Resolved');

        if (escalated.length > 0) {
            badge.style.display = 'inline-block';
            badge.textContent = escalated.length;
        } else {
            badge.style.display = 'none';
        }

        // Dynamically update main dashboard counts
        const ticketCountEl = document.getElementById('ticket-count');
        if (ticketCountEl) ticketCountEl.textContent = escalated.length;
        
        const resolvedTicketCountEl = document.getElementById('resolved-ticket-count');
        if (resolvedTicketCountEl) resolvedTicketCountEl.textContent = resolved.length;

        const activeTickets = currentOfficerTab === 'escalated' ? escalated : resolved;

        if (activeTickets.length === 0) {
            container.innerHTML = `<p style="padding:20px; font-size:0.85rem; color:var(--text-muted); text-align:center;">${dict.officer_no_cases || 'No cases in this category.'}</p>`;
            return;
        }

        container.innerHTML = '';
        activeTickets.forEach((ticket) => {
            const item = document.createElement('div');
            item.className = `ticket-item ${selectedTicketId === ticket.id ? 'active' : ''}`;
            
            let queryTrimmed = ticket.queryText;
            if (queryTrimmed.length > 45) queryTrimmed = queryTrimmed.substring(0, 45) + '...';

            const badgeClass = ticket.status === 'Escalated' ? 'badge-pending' : 'badge-resolved';
            const badgeLabel = ticket.status === 'Escalated' ? 'PENDING' : 'RESOLVED';

            item.innerHTML = `
                <div class="ticket-meta">
                    <span>${ticket.id}</span>
                    <span>${ticket.date}</span>
                </div>
                <div class="ticket-query">${queryTrimmed}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                    <span style="font-size:0.75rem; color:var(--text-muted);">${ticket.location}</span>
                    <span class="badge ${badgeClass}">${badgeLabel}</span>
                </div>
            `;

            item.addEventListener('click', () => {
                selectedTicketId = ticket.id;
                renderOfficerTickets();
                loadActiveTicket(ticket);
            });

            container.appendChild(item);
        });
    }

    // Set up tab event listeners
    document.addEventListener('DOMContentLoaded', () => {
        const btnEsc = document.getElementById('btn-tab-escalated');
        const btnRes = document.getElementById('btn-tab-resolved');
        
        if (btnEsc && btnRes) {
            btnEsc.addEventListener('click', () => {
                currentOfficerTab = 'escalated';
                btnEsc.style.background = 'var(--primary-color)';
                btnEsc.style.color = 'white';
                btnEsc.style.border = 'none';
                
                btnRes.style.background = 'var(--bg-surface)';
                btnRes.style.color = 'var(--text-muted)';
                btnRes.style.border = '1px solid var(--border-color)';
                
                selectedTicketId = null;
                document.getElementById('ticket-detail-active').style.display = 'none';
                document.getElementById('ticket-detail-empty').style.display = 'flex';
                renderOfficerTickets();
            });

            btnRes.addEventListener('click', () => {
                currentOfficerTab = 'resolved';
                btnRes.style.background = 'var(--primary-color)';
                btnRes.style.color = 'white';
                btnRes.style.border = 'none';
                
                btnEsc.style.background = 'var(--bg-surface)';
                btnEsc.style.color = 'var(--text-muted)';
                btnEsc.style.border = '1px solid var(--border-color)';
                
                selectedTicketId = null;
                document.getElementById('ticket-detail-active').style.display = 'none';
                document.getElementById('ticket-detail-empty').style.display = 'flex';
                renderOfficerTickets();
            });
        }
    });

    function loadActiveTicket(ticket) {
        document.getElementById('ticket-detail-empty').style.display = 'none';
        
        const detailPane = document.getElementById('ticket-detail-active');
        detailPane.style.display = 'flex';

        document.getElementById('detail-farmer-name').textContent = ticket.farmerName;
        document.getElementById('detail-farmer-meta').textContent = `${ticket.location} | Season: ${ticket.season} | Query: ${ticket.queryType}`;
        document.getElementById('detail-query-type').textContent = `Inquiry Type: ${ticket.queryType}`;
        document.getElementById('detail-query-text').textContent = `"${ticket.queryText}"`;

        const imageSection = document.getElementById('detail-image-section');
        const detailImg = document.getElementById('detail-uploaded-img');
        if (ticket.imgUrl) {
            imageSection.style.display = 'block';
            detailImg.src = ticket.imgUrl;
        } else {
            imageSection.style.display = 'none';
        }

        // Setup override presets
        const matchedDKey = ticket.diseaseKey || 'Tomato Leaf Mold';
        const diseaseObj = diseaseTranslations[matchedDKey] || diseaseTranslations['Tomato Leaf Mold'];
        const draft = diseaseObj.en;
        
        document.getElementById('detail-ai-confidence').textContent = ticket.confidence;
        document.getElementById('detail-draft-disease').textContent = draft.name;
        document.getElementById('detail-draft-pesticide').textContent = draft.pesticide;
        document.getElementById('detail-draft-fertilizer').textContent = draft.fertilizer;

        const isResolved = ticket.status === 'Resolved';

        document.getElementById('form-prescribe-disease').value = isResolved ? ticket.diseaseName : draft.name;
        document.getElementById('form-prescribe-pesticide').value = isResolved ? ticket.pesticide : draft.pesticide;
        document.getElementById('form-prescribe-fertilizer').value = isResolved ? ticket.fertilizer : draft.fertilizer;
        
        const draftIrrigation = draft.irrigation;
        document.getElementById('form-prescribe-irrigation').value = isResolved ? ticket.irrigation : draftIrrigation;
        document.getElementById('form-prescribe-notes').value = isResolved ? (ticket.officerResponse || 'Resolved case.') : `Verified disease diagnosis as ${draft.name}. Follow recommended fungicide schedule.`;

        // Disable inputs if case is resolved
        document.getElementById('form-prescribe-disease').disabled = isResolved;
        document.getElementById('form-prescribe-pesticide').disabled = isResolved;
        document.getElementById('form-prescribe-fertilizer').disabled = isResolved;
        document.getElementById('form-prescribe-irrigation').disabled = isResolved;
        document.getElementById('form-prescribe-notes').disabled = isResolved;

        const submitBtn = document.getElementById('form-submit-btn');
        const resetBtn = document.getElementById('form-reset-btn');
        if (isResolved) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Resolved Case (Locked)';
            submitBtn.style.opacity = '0.5';
            submitBtn.style.cursor = 'not-allowed';
            
            resetBtn.disabled = true;
            resetBtn.style.opacity = '0.5';
            resetBtn.style.cursor = 'not-allowed';
            
            document.getElementById('detail-status-badge').className = 'badge badge-resolved';
            document.getElementById('detail-status-badge').textContent = 'RESOLVED';
        } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Expert Response';
            submitBtn.style.opacity = '1';
            submitBtn.style.cursor = 'pointer';
            
            resetBtn.disabled = false;
            resetBtn.style.opacity = '1';
            resetBtn.style.cursor = 'pointer';
            
            document.getElementById('detail-status-badge').className = 'badge badge-pending';
            document.getElementById('detail-status-badge').textContent = 'PENDING EXPERT REVIEW';
        }
    }

    document.getElementById('form-reset-btn').addEventListener('click', () => {
        if (!selectedTicketId) return;
        const ticket = cachedQueries.find(q => q.id === selectedTicketId);
        if (ticket) {
            loadActiveTicket(ticket);
            showToast("Form fields reset to AI draft.", "info");
        }
    });

    document.getElementById('form-submit-btn').addEventListener('click', async () => {
        if (!selectedTicketId) return;

        const prescribeDisease = document.getElementById('form-prescribe-disease').value.trim();
        const prescribePesticide = document.getElementById('form-prescribe-pesticide').value.trim();
        const prescribeFertilizer = document.getElementById('form-prescribe-fertilizer').value.trim();
        const prescribeIrrigation = document.getElementById('form-prescribe-irrigation').value.trim();
        const prescribeNotes = document.getElementById('form-prescribe-notes').value.trim();

        if (!prescribeDisease || !prescribePesticide || !prescribeFertilizer || !prescribeIrrigation) {
            showToast("Please fill all mandatory fields.", "warning");
            return;
        }

        try {
            const response = await fetch(`/api/queries/${selectedTicketId}/resolve`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    diseaseName: prescribeDisease,
                    pesticide: prescribePesticide,
                    fertilizer: prescribeFertilizer,
                    irrigation: prescribeIrrigation,
                    officerResponse: prescribeNotes
                })
            });

            if (response.ok) {
                const dict = translations[currentLanguage] || translations.en;
                showToast(`${dict.toast_ticket_submit} (${selectedTicketId})`, "success");
                selectedTicketId = null;

                await loadBackendData();
                
                document.getElementById('ticket-detail-active').style.display = 'none';
                document.getElementById('ticket-detail-empty').style.display = 'flex';
            }
        } catch (err) {
            console.error("Resolution submit failed", err);
            showToast("Failed to resolve ticket", "error");
        }
    });

    // ----------------------------------------------------
    // 12. INQUIRY HISTORY MODAL POPUP
    // ----------------------------------------------------
    function renderHistoryList() {
        const historyList = document.getElementById('history-list');
        const dict = translations[currentLanguage] || translations.en;

        if (cachedQueries.length === 0) {
            historyList.innerHTML = `<p style="font-size:0.75rem; color:var(--text-muted); text-align:center; padding:10px;">${dict.history_empty}</p>`;
            return;
        }

        historyList.innerHTML = '';
        cachedQueries.forEach((q) => {
            const item = document.createElement('div');
            item.className = 'history-item';
            
            let statusIcon = '<i data-lucide="check-circle" style="width:12px; height:12px; color:var(--success);"></i>';
            if (q.status === 'Escalated') {
                statusIcon = '<i data-lucide="help-circle" style="width:12px; height:12px; color:var(--warning);"></i>';
            }

            let displayName = q.diseaseName;
            if (diseaseTranslations[q.diseaseKey]) {
                displayName = diseaseTranslations[q.diseaseKey][currentLanguage].name;
            }

            item.innerHTML = `
                <div class="history-item-header">
                    <span>${q.id} | ${q.date}</span>
                    <span style="display:flex; align-items:center; gap:4px;">${q.status} ${statusIcon}</span>
                </div>
                <div class="history-item-query">Query: ${q.queryText}</div>
                <div style="font-size:0.75rem; color:var(--primary-color); font-weight:600; margin-top:4px;">Diagnosis: ${displayName}</div>
            `;
            
            item.addEventListener('click', () => {
                displayQueryOnDashboard(q);
                let dName = q.diseaseName;
                let dPest = q.pesticide;
                let dFert = q.fertilizer;
                let dIrr = q.irrigation;

                if (diseaseTranslations[q.diseaseKey] && !q.officerResponse && q.status !== 'Escalated') {
                    const transObj = diseaseTranslations[q.diseaseKey][currentLanguage];
                    dName = transObj.name;
                    dPest = transObj.pesticide;
                    dFert = transObj.fertilizer;
                    dIrr = transObj.irrigation;
                }

                let responseHTML = `
                    <p><strong>Query:</strong> ${q.queryText}</p>
                    <p><strong>Method:</strong> ${q.queryType}</p>
                    <p><strong>Location:</strong> ${q.location} | <strong>Season:</strong> ${q.season}</p>
                    <hr style="margin: 12px 0; border: none; border-top: 1px solid var(--border-color);">
                    <p><strong>Diagnosis:</strong> ${dName} (Confidence: ${q.confidence}%)</p>
                    <p><strong>Pesticide:</strong> ${dPest}</p>
                    <p><strong>Fertilizer:</strong> ${dFert}</p>
                    <p><strong>Irrigation:</strong> ${dIrr}</p>
                    <p><strong>Weather Alerts:</strong> ${q.weatherAlert}</p>
                    <p><strong>Subsidies / Schemes:</strong> ${q.schemeName}</p>
                `;

                if (q.officerResponse) {
                    responseHTML += `
                        <div style="margin-top:16px; padding:12px; border-radius:8px; background:#d4edda; border:1px solid #c3e6cb; color:#155724;">
                            <strong>Expert Agri-Officer Response:</strong><br>
                            ${q.officerResponse}
                        </div>
                    `;
                } else if (q.status === 'Escalated') {
                    responseHTML += `
                        <div style="margin-top:16px; padding:12px; border-radius:8px; background:#fff3cd; border:1px solid #ffeeba; color:#856404;">
                            <strong>Status: Escalated</strong><br>
                            This query has low confidence and is queued for a human Agriculture Officer review. The advice will update once they submit their response.
                        </div>
                    `;
                }

                openModal(`Query Details - ${q.id}`, responseHTML);
            });

            historyList.appendChild(item);
        });
        lucide.createIcons();
    }

    // ----------------------------------------------------
    // 13. SYSTEM ARCHITECTURE DIAGRAM NODE INSPECTOR
    // ----------------------------------------------------
    const svgNodes = document.querySelectorAll('.diagram-node');
    const infoTitle = document.getElementById('node-info-title');
    const infoStatus = document.getElementById('node-info-status');
    const infoDetails = document.getElementById('node-info-details');
    const infoMetrics = document.getElementById('node-info-metrics');
    const metricsList = document.getElementById('node-metrics-list');

    svgNodes.forEach(node => {
        node.addEventListener('click', () => {
            const nodeId = node.getAttribute('data-node-id');
            selectedNodeId = nodeId;
            
            svgNodes.forEach(n => n.classList.remove('active'));
            node.classList.add('active');

            loadNodeDetails(nodeId);
        });
    });

    function loadNodeDetails(nodeId) {
        const dict = translations[currentLanguage] || translations.en;
        infoMetrics.style.display = 'block';
        
        let detailsHTML = '';
        let statusText = dict.status_online;
        let statusColor = 'var(--success)';
        let metricsHTML = '';

        switch (nodeId) {
            case 'farmer-node':
                infoTitle.textContent = "Farmer Node";
                detailsHTML = `
                    <p>Represents the client entry portal. The farmer triggers the advisory workflow by inputting crop text, submitting localized voice, or uploading crop leaf photographs.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Active Users:</span><strong>242</strong></div>
                    <div style="display:flex; justify-content:space-between;"><span>Avg Queries/Day:</span><strong>98</strong></div>
                    <div style="display:flex; justify-content:space-between;"><span>Active Locale:</span><strong>${currentLanguage.toUpperCase()}</strong></div>
                `;
                break;
            case 'node-text-query':
                infoTitle.textContent = "Text Query Parser";
                detailsHTML = `
                    <p>Translates farmer keyboard queries. Feeds clean strings into the Gemini Knowledge Engine for prompt extraction.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Requests Processed:</span><strong>1,510</strong></div>
                `;
                break;
            case 'node-voice-query':
                infoTitle.textContent = "Voice Query Audio Engine";
                detailsHTML = `
                    <p>Integrates with HTML5 Web Speech API and regional audio models to transcribe farmer speech queries dynamically in 8 regional languages.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Speech Accuracy:</span><strong>93.4%</strong></div>
                `;
                break;
            case 'node-image-query':
                infoTitle.textContent = "Crop Image Uploader";
                detailsHTML = `
                    <p>Captures leaf photos and sends them to the CNN disease classifier model. Triggers scanning animation overlays upon file upload.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Image Uploads:</span><strong>780</strong></div>
                `;
                break;
            case 'node-ai-advisory':
                infoTitle.textContent = "AI Advisory Central Unit";
                detailsHTML = `
                    <p>The system's central processing unit. Serves as the traffic controller, routing query inputs to the Gemini Knowledge Engine, databases, and weather APIs, and formatting raw outcomes for the Context-Aware Decision Engine.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>CPU Threads:</span><strong>32 Active</strong></div>
                    <div style="display:flex; justify-content:space-between;"><span>Latency:</span><strong>45ms</strong></div>
                `;
                break;
            case 'node-gemini-llm':
                infoTitle.textContent = "Gemini LLM Knowledge Engine";
                detailsHTML = `
                    <p>Large Language Model configuration node. Extracts crop symptoms, resolves spelling variations, and drafts pesticides, NPK fertilizer advice, and irrigation details from raw textual farmer queries.</p>
                    <div style="margin-top:12px; border:1px solid var(--border-color); padding:8px; border-radius:4px; font-size:0.8rem; background:var(--bg-base);">
                        <strong>System Prompt configuration:</strong><br>
                        <textarea id="inspect-ai-prompt" style="width:100%; font-size:0.75rem; min-height:40px; margin-top:4px; outline:none; border:1px solid var(--border-color);" rows="2">${aiPromptSystem}</textarea>
                        <button class="primary-btn" id="inspect-save-prompt" style="font-size:0.7rem; padding:4px 8px; margin-top:4px;">Save</button>
                    </div>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Model Name:</span><strong>Gemini Flash</strong></div>
                    <div style="display:flex; justify-content:space-between;"><span>Tokens Consumed:</span><strong>${aiTokensUsed}</strong></div>
                `;
                break;
            case 'node-knowledge-db':
                infoTitle.textContent = "Agriculture Knowledge Database";
                detailsHTML = `
                    <p>A relational SQLite repository of crop symptoms, diagnosed plant diseases, chemical treatments, organic remedies, and NPK fertilizer guidelines.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Total Diseases:</span><strong>${cachedDiseases.length}</strong></div>
                `;
                break;
            case 'node-weather-api':
                infoTitle.textContent = "Weather API Integration";
                detailsHTML = `
                    <p>Integrates global meteorological forecasts. Supplies localized humidity, temperature, and storm alerts to adjust irrigation cycles and issue pesticide spraying warnings.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Weather Feed:</span><strong>OpenWeather Map</strong></div>
                `;
                break;
            case 'node-disease-model':
                infoTitle.textContent = "Crop Disease CNN Model";
                detailsHTML = `
                    <p>Deep learning Convolutional Neural Network (ResNet-50) trained to identify plant lesions and fungal structures. Returns bounding boxes and diagnostic class scores.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Accuracy:</span><strong>98.9%</strong></div>
                `;
                break;
            case 'node-schemes-db':
                infoTitle.textContent = "Government Schemes Database";
                detailsHTML = `
                    <p>Houses guidelines and URLs for agricultural benefits, crop insurance policies, PM-KISAN grants, and micro-irrigation subsidies.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Active Schemes:</span><strong>${cachedSchemes.length}</strong></div>
                `;
                break;
            case 'node-farmer-history-db':
                infoTitle.textContent = "Farmer History Database";
                detailsHTML = `
                    <p>Chronological SQL registry logs of farmer inquiry types, context variables, AI confidence results, and officer overrides.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Queries Logged:</span><strong>${cachedQueries.length}</strong></div>
                `;
                break;
            case 'node-decision-engine':
                infoTitle.textContent = "Context-Aware Decision Engine";
                detailsHTML = `
                    <p>The brain of the system. Blends AI draft suggestions with regional database factors: location (micro-climatic soils), seasonal indices, and history (past sprays) to compile the final crop advisory.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Decision Matrices:</span><strong>Active</strong></div>
                `;
                break;
            case 'node-learning-engine':
                infoTitle.textContent = "Learning Engine (Weights Adjustment)";
                detailsHTML = `
                    <p>Reviews feedback logs (accurate vs. inaccurate outputs) and automatically updates decision confidence weights using a gradient feedback model.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Loss Rate:</span><strong>0.005</strong></div>
                `;
                break;
            case 'node-agri-officer-escalation':
                infoTitle.textContent = "Agriculture Officer (Expert Response)";
                statusText = cachedQueries.filter(q => q.status === 'Escalated').length > 0 ? dict.status_ready : dict.status_standby;
                statusColor = cachedQueries.filter(q => q.status === 'Escalated').length > 0 ? 'var(--warning)' : 'var(--success)';
                detailsHTML = `
                    <p>Human-in-the-loop fallback mechanism. Activated when AI confidence drops below the threshold limit. Allows expert extension officers to override recommendations, diagnose complex anomalies, and save responses back to the farmer.</p>
                `;
                metricsHTML = `
                    <div style="display:flex; justify-content:space-between;"><span>Active Officers:</span><strong>12 Global</strong></div>
                    <div style="display:flex; justify-content:space-between;"><span>Queue Size:</span><strong>${cachedQueries.filter(q => q.status === 'Escalated').length}</strong></div>
                `;
                break;
            default:
                infoTitle.textContent = dict.arch_title;
                infoStatus.textContent = dict.status_ready;
                infoStatus.style.background = 'var(--success)';
                infoDetails.innerHTML = `<p>${dict.arch_instruction_1}</p>`;
                infoMetrics.style.display = 'none';
        }

        if (nodeId) {
            infoStatus.textContent = statusText;
            infoStatus.style.backgroundColor = statusColor;
            infoDetails.innerHTML = detailsHTML;
            metricsList.innerHTML = metricsHTML;
            
            const saveBtn = document.getElementById('inspect-save-prompt');
            if (saveBtn) {
                saveBtn.addEventListener('click', () => {
                    aiPromptSystem = document.getElementById('inspect-ai-prompt').value;
                    showToast(dict.toast_prompt_save, "success");
                });
            }
        }
    }

    function highlightSvgNode(nodeId, active) {
        const node = document.querySelector(`[data-node-id="${nodeId}"]`);
        if (node) {
            if (active) {
                node.classList.add('active');
                const rect = node.querySelector('rect') || node.querySelector('circle');
                if (rect) rect.setAttribute('filter', 'url(#glow)');
            } else {
                node.classList.remove('active');
                const rect = node.querySelector('rect') || node.querySelector('circle');
                if (rect) rect.removeAttribute('filter');
            }
        }
    }

    function highlightSvgConnector(connId, active) {
        const conn = document.getElementById(connId);
        if (conn) {
            if (active) {
                conn.classList.add('active');
                conn.style.stroke = 'var(--accent-color)';
                conn.style.strokeWidth = '3px';
            } else {
                conn.classList.remove('active');
                conn.style.stroke = '#bdc3c7';
                conn.style.strokeWidth = '2px';
                if (connId.includes('escalate')) {
                    conn.style.stroke = '#e74c3c';
                    conn.style.strokeWidth = '2.5px';
                }
            }
        }
    }

    function resetSvgHighlights() {
        svgNodes.forEach(n => {
            const nodeId = n.getAttribute('data-node-id');
            highlightSvgNode(nodeId, false);
        });

        const connectors = [
            'connector-f-t', 'connector-f-v', 'connector-f-i',
            'connector-t-c', 'connector-v-c', 'connector-i-c',
            'connector-c-llm', 'connector-c-kdb', 'connector-c-weather',
            'connector-c-disease', 'connector-c-gov', 'connector-c-history',
            'connector-c-decision', 'connector-loc-d', 'connector-sea-d',
            'connector-hist-d', 'connector-d-learning', 'connector-d-out',
            'connector-escalate'
        ];

        connectors.forEach(c => highlightSvgConnector(c, false));
        document.getElementById('svg-node-officer-bg').setAttribute('fill', '#ffffff');
    }

    // ----------------------------------------------------
    // 14. DATABASE MANAGER CRUD DISPATCHES
    // ----------------------------------------------------
    const dbTabs = document.querySelectorAll('.db-tab-btn');
    let activeDB = 'diseases';

    dbTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            dbTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeDB = tab.getAttribute('data-db');
            renderDatabaseTable();
        });
    });

    function renderDatabaseTable() {
        const headersRow = document.getElementById('db-table-headers');
        const body = document.getElementById('db-table-body');
        const insertForm = document.getElementById('db-insert-form');
        const dict = translations[currentLanguage] || translations.en;
        
        headersRow.innerHTML = '';
        body.innerHTML = '';
        insertForm.innerHTML = '';

        if (activeDB === 'diseases') {
            headersRow.innerHTML = `
                <th>ID</th>
                <th>Crop</th>
                <th>Disease Name</th>
                <th>Symptoms Preview (EN)</th>
                <th>Pesticide (EN)</th>
                <th>Action</th>
            `;

            cachedDiseases.forEach((item) => {
                const diseaseDetails = diseaseTranslations[item.diseaseName] ? diseaseTranslations[item.diseaseName].en : { symptoms: 'N/A', pesticide: 'N/A' };
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${item.id}</td>
                    <td><strong>${item.crop.toUpperCase()}</strong></td>
                    <td>${item.diseaseName}</td>
                    <td style="max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${diseaseDetails.symptoms}</td>
                    <td style="max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${diseaseDetails.pesticide}</td>
                    <td><button class="primary-btn delete-db-btn" data-id="${item.id}" style="padding:4px 8px; font-size:0.75rem; background:var(--danger);"><i data-lucide="trash-2" style="width:12px; height:12px;"></i></button></td>
                `;
                body.appendChild(tr);
            });

            insertForm.innerHTML = `
                <div class="form-group">
                    <label>Crop Type</label>
                    <select class="text-input" id="new-crop" style="width:100%;">
                        <option value="tomato">Tomato</option>
                        <option value="rice">Rice</option>
                        <option value="potato">Potato</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Disease Name</label>
                    <input type="text" class="text-input" id="new-disease-name" placeholder="e.g., Soybean Rust" required>
                </div>
                <div class="form-group" style="grid-column: span 2;">
                    <label>Symptoms Description (English)</label>
                    <textarea class="form-textarea" id="new-symptoms" placeholder="Describe symptoms..." required></textarea>
                </div>
                <div class="form-group">
                    <label>Pesticide Recommendation (English)</label>
                    <input type="text" class="text-input" id="new-pesticide" placeholder="e.g., Copper fungicide" required>
                </div>
                <div class="form-group">
                    <label>Fertilizer Advice (English)</label>
                    <input type="text" class="text-input" id="new-fertilizer" placeholder="e.g., Increase Potassium" required>
                </div>
                <div class="form-group">
                    <label>Irrigation Suggestion (English)</label>
                    <input type="text" class="text-input" id="new-irrigation" placeholder="e.g., Morning watering" required>
                </div>
                <div class="form-actions" style="grid-column: span 2;">
                    <button type="submit" class="primary-btn" id="db-submit-row">Add Disease Profile</button>
                </div>
            `;
        } else if (activeDB === 'schemes') {
            headersRow.innerHTML = `
                <th>ID</th>
                <th>Scheme Name</th>
                <th>Benefit Details</th>
                <th>URL Link</th>
                <th>Action</th>
            `;

            cachedSchemes.forEach((item) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${item.id}</td>
                    <td><strong>${item.name}</strong></td>
                    <td style="max-width:300px;">${item.benefit}</td>
                    <td><a href="${item.link}" target="_blank" style="color:var(--primary-color);">${item.link}</a></td>
                    <td><button class="primary-btn delete-db-btn" data-id="${item.id}" style="padding:4px 8px; font-size:0.75rem; background:var(--danger);"><i data-lucide="trash-2" style="width:12px; height:12px;"></i></button></td>
                `;
                body.appendChild(tr);
            });

            insertForm.innerHTML = `
                <div class="form-group" style="grid-column: span 2;">
                    <label>Scheme Name</label>
                    <input type="text" class="text-input" id="new-scheme-name" placeholder="e.g., Farm Grant" required>
                </div>
                <div class="form-group" style="grid-column: span 2;">
                    <label>Benefit Description</label>
                    <textarea class="form-textarea" id="new-scheme-benefit" placeholder="Explain details..." required></textarea>
                </div>
                <div class="form-group" style="grid-column: span 2;">
                    <label>Application Link</label>
                    <input type="url" class="text-input" id="new-scheme-link" placeholder="https://..." required>
                </div>
                <div class="form-actions" style="grid-column: span 2;">
                    <button type="submit" class="primary-btn" id="db-submit-row">Add Scheme Record</button>
                </div>
            `;
        } else {
            headersRow.innerHTML = `
                <th>Log ID</th>
                <th>Date / Time</th>
                <th>Method</th>
                <th>Query Text</th>
                <th>Diagnosis</th>
                <th>Confidence</th>
                <th>Status</th>
            `;

            cachedQueries.forEach((item) => {
                const tr = document.createElement('tr');
                let badgeClass = item.status === 'Resolved' ? 'badge-resolved' : 'badge-pending';
                
                let dispDiagnosis = item.diseaseName;
                if (diseaseTranslations[item.diseaseKey]) {
                    dispDiagnosis = diseaseTranslations[item.diseaseKey][currentLanguage].name;
                }

                tr.innerHTML = `
                    <td>${item.id}</td>
                    <td>${item.date}</td>
                    <td>${item.queryType}</td>
                    <td style="max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.queryText}</td>
                    <td>${dispDiagnosis}</td>
                    <td>${item.confidence}%</td>
                    <td><span class="badge ${badgeClass}">${item.status.toUpperCase()}</span></td>
                `;
                body.appendChild(tr);
            });

            document.getElementById('db-insert-card').style.display = 'none';
            lucide.createIcons();
            return;
        }

        document.getElementById('db-insert-card').style.display = 'block';
        lucide.createIcons();

        // Delete Row from server database
        const deleteButtons = document.querySelectorAll('.delete-db-btn');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', async () => {
                const rowId = parseInt(btn.getAttribute('data-id'));
                if (confirm(`Delete database record ID: ${rowId}?`)) {
                    try {
                        const path = activeDB === 'diseases' ? `/api/diseases/${rowId}` : `/api/schemes/${rowId}`;
                        await fetch(path, { method: 'DELETE' });
                        showToast("Record deleted.", "success");
                        await loadBackendData();
                    } catch (err) {
                        console.error("Delete failed", err);
                    }
                }
            });
        });

        // Insert Row to server database
        const submitRowBtn = document.getElementById('db-submit-row');
        if (submitRowBtn) {
            submitRowBtn.addEventListener('click', async () => {
                if (activeDB === 'diseases') {
                    const newCrop = document.getElementById('new-crop').value;
                    const newName = document.getElementById('new-disease-name').value.trim();
                    const newSym = document.getElementById('new-symptoms').value.trim();
                    const newPest = document.getElementById('new-pesticide').value.trim();
                    const newFert = document.getElementById('new-fertilizer').value.trim();
                    const newIrr = document.getElementById('new-irrigation').value.trim();

                    if (!newName || !newSym || !newPest || !newFert || !newIrr) {
                        showToast("Please fill out all fields", "warning");
                        return;
                    }

                    // Add local translation vectors
                    diseaseTranslations[newName] = {
                        en: { name: newName, symptoms: newSym, pesticide: newPest, fertilizer: newFert, irrigation: newIrr, scheme: 'General agricultural support' }
                    };
                    ['es', 'pt', 'ja', 'sw', 'hi', 'ta', 'ml'].forEach(l => {
                        diseaseTranslations[newName][l] = JSON.parse(JSON.stringify(diseaseTranslations[newName].en));
                    });

                    try {
                        await fetch('/api/diseases', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                crop: newCrop,
                                diseaseName: newName,
                                thresholdConfidence: 85
                            })
                        });
                        showToast(dict.toast_db_add, "success");
                        await loadBackendData();
                    } catch (err) {
                        console.error("Insert disease failed", err);
                    }
                } else if (activeDB === 'schemes') {
                    const newSchName = document.getElementById('new-scheme-name').value.trim();
                    const newSchBen = document.getElementById('new-scheme-benefit').value.trim();
                    const newSchLnk = document.getElementById('new-scheme-link').value.trim();

                    if (!newSchName || !newSchBen || !newSchLnk) {
                        showToast("Please fill out all fields", "warning");
                        return;
                    }

                    try {
                        await fetch('/api/schemes', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                name: newSchName,
                                benefit: newSchBen,
                                link: newSchLnk
                            })
                        });
                        showToast(dict.toast_db_add, "success");
                        await loadBackendData();
                    } catch (err) {
                        console.error("Insert scheme failed", err);
                    }
                }
            });
        }
    }

    // Dynamic toast notification generator
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let iconName = 'check-circle';
        if (type === 'warning') iconName = 'alert-triangle';
        if (type === 'error') iconName = 'x-circle';

        toast.innerHTML = `<i data-lucide="${iconName}"></i> <span>${message}</span>`;
        container.appendChild(toast);
        lucide.createIcons();

        setTimeout(() => {
            toast.style.animation = 'slide-in-right 0.3s reverse forwards';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    const modal = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    function openModal(title, contentHTML) {
        modalTitle.textContent = title;
        modalBody.innerHTML = contentHTML;
        modal.style.display = 'flex';
    }

    modalCloseBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // ----------------------------------------------------
    // 14.5 INTERACTIVE UI EVENT LISTENERS
    // ----------------------------------------------------
    // Navbar switching
    const navItems = document.querySelectorAll('.nav-item');
    const panels = document.querySelectorAll('.content-panel');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            item.classList.add('active');
            
            const targetPanel = item.getAttribute('data-panel');
            document.getElementById(targetPanel).classList.add('active');
            
            // Update Title according to active translation
            const dict = translations[currentLanguage] || translations.en;
            const viewTitle = document.getElementById('view-title');
            if (targetPanel === 'farmer-panel') viewTitle.textContent = dict.view_farmer_title;
            else if (targetPanel === 'officer-panel') viewTitle.textContent = dict.nav_officer;
            else if (targetPanel === 'diagram-panel') viewTitle.textContent = dict.nav_architecture;
            else if (targetPanel === 'db-panel') viewTitle.textContent = dict.nav_kb;
        });
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('krishi_theme', newTheme);
            showToast(`Switched to ${newTheme} mode`, "info");
        });
    }

    // Load saved theme on startup
    const savedTheme = localStorage.getItem('krishi_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Accordion / Input Methods switcher
    const inputMethodsList = document.querySelectorAll('.input-method');
    inputMethodsList.forEach(method => {
        method.addEventListener('click', (e) => {
            // Do not switch if user clicks inside query buttons, inputs, file upload links or cards
            if (e.target.closest('button') || e.target.closest('input') || e.target.closest('.suggestion-link') || e.target.closest('.sample-image-card')) {
                return;
            }
            inputMethodsList.forEach(m => m.classList.remove('active'));
            method.classList.add('active');
        });
    });

    // Suggestion Links
    const suggLink1 = document.getElementById('sugg-link-1');
    const suggLink2 = document.getElementById('sugg-link-2');
    const textQueryInputEl = document.getElementById('text-query-input');
    
    if (suggLink1 && textQueryInputEl) {
        suggLink1.addEventListener('click', () => {
            textQueryInputEl.value = suggLink1.textContent;
            textQueryInputEl.focus();
        });
    }
    if (suggLink2 && textQueryInputEl) {
        suggLink2.addEventListener('click', () => {
            textQueryInputEl.value = suggLink2.textContent;
            textQueryInputEl.focus();
        });
    }

    // Escalation dashboard quick-jump shortcut
    const gotoOfficerBtn = document.getElementById('goto-officer-btn');
    if (gotoOfficerBtn) {
        gotoOfficerBtn.addEventListener('click', () => {
            const officerTab = document.querySelector('[data-panel="officer-panel"]');
            if (officerTab) {
                officerTab.click();
            }
        });
    }

    // Clear History Button
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', async () => {
            if (confirm("Are you sure you want to clear the entire query history?")) {
                try {
                    const response = await fetch('/api/queries/clear', { method: 'POST' });
                    if (response.ok) {
                        showToast("Query history database cleared.", "success");
                        await loadBackendData();
                    }
                } catch (err) {
                    console.error("Failed to clear query logs", err);
                    showToast("Failed to clear history", "error");
                }
            }
        });
    }

    // ----------------------------------------------------
    // 14. GOOGLE AUTHENTICATOR (Planner login & session state)
    // ----------------------------------------------------
    const loginOverlay = document.getElementById('login-overlay');
    const googleLoginBtn = document.getElementById('google-login-btn');
    const logoutBtn = document.getElementById('auth-logout-btn');
    const profileSection = document.getElementById('user-profile-section');
    const profileAvatar = document.getElementById('user-avatar');
    const profileName = document.getElementById('user-name');
    const profileEmail = document.getElementById('user-email');

    // Default mock profiles for Google Sign-in selector simulation
    const mockGoogleProfiles = [
        { name: "Ramesh Nair", email: "ramesh.nair@agri.gov.in", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Carlos Silva", email: "carlos.silva@agropresets.br", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Suresh Kumar", email: "suresh.kumar@krishi.org", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80" }
    ];

    function applyUserSession(user) {
        if (!user) {
            loginOverlay.classList.remove('hidden');
            profileSection.style.display = 'none';
            logoutBtn.style.display = 'none';
            return;
        }

        // Lock/unlock layout
        loginOverlay.classList.add('hidden');
        profileSection.style.display = 'flex';
        logoutBtn.style.display = 'flex';

        // Update displays
        profileAvatar.src = user.avatar;
        profileName.textContent = user.name;
        profileEmail.textContent = user.email;
    }

    // Bind login triggers
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', () => {
            // Open a simulated Google Account Picker pop-up modal
            const pickerOverlay = document.createElement('div');
            pickerOverlay.style.position = 'fixed';
            pickerOverlay.style.top = '0';
            pickerOverlay.style.left = '0';
            pickerOverlay.style.width = '100%';
            pickerOverlay.style.height = '100%';
            pickerOverlay.style.background = 'rgba(0,0,0,0.6)';
            pickerOverlay.style.zIndex = '10000';
            pickerOverlay.style.display = 'flex';
            pickerOverlay.style.alignItems = 'center';
            pickerOverlay.style.justifyContent = 'center';

            const pickerCard = document.createElement('div');
            pickerCard.className = 'modal-content';
            pickerCard.style.maxWidth = '360px';
            pickerCard.style.padding = '24px';
            pickerCard.style.textAlign = 'center';

            pickerCard.innerHTML = `
                <div style="font-size: 1.2rem; font-weight: 700; color: var(--primary-color); margin-bottom: 12px;">Sign in with Google</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 20px;">Choose an account to continue to Krishi Officer:</div>
                <div id="google-profile-choices" style="display:flex; flex-direction:column; gap:12px;"></div>
            `;

            pickerOverlay.appendChild(pickerCard);
            document.body.appendChild(pickerOverlay);

            const choicesContainer = pickerCard.querySelector('#google-profile-choices');
            mockGoogleProfiles.forEach(p => {
                const choiceBtn = document.createElement('button');
                choiceBtn.style.display = 'flex';
                choiceBtn.style.alignItems = 'center';
                choiceBtn.style.gap = '12px';
                choiceBtn.style.padding = '10px 14px';
                choiceBtn.style.width = '100%';
                choiceBtn.style.background = 'var(--bg-base)';
                choiceBtn.style.border = '1px solid var(--border-color)';
                choiceBtn.style.borderRadius = 'var(--border-radius-md)';
                choiceBtn.style.cursor = 'pointer';
                choiceBtn.style.textAlign = 'left';
                choiceBtn.style.transition = 'all 0.2s';

                choiceBtn.innerHTML = `
                    <img src="${p.avatar}" style="width:32px; height:32px; border-radius:50%; object-fit:cover;">
                    <div>
                        <div style="font-weight:600; font-size:0.8rem; color:var(--text-main);">${p.name}</div>
                        <div style="font-size:0.7rem; color:var(--text-muted);">${p.email}</div>
                    </div>
                `;

                choiceBtn.addEventListener('mouseenter', () => choiceBtn.style.borderColor = 'var(--primary-color)');
                choiceBtn.addEventListener('mouseleave', () => choiceBtn.style.borderColor = 'var(--border-color)');

                choiceBtn.addEventListener('click', () => {
                    localStorage.setItem('krishi_auth_user', JSON.stringify(p));
                    applyUserSession(p);
                    document.body.removeChild(pickerOverlay);
                    showToast(`Signed in successfully as ${p.name}!`, "success");
                });

                choicesContainer.appendChild(choiceBtn);
            });
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('krishi_auth_user');
            applyUserSession(null);
            showToast("Signed out successfully.", "success");
        });
    }

    // Initial session check
    const savedUserSession = localStorage.getItem('krishi_auth_user');
    if (savedUserSession) {
        applyUserSession(JSON.parse(savedUserSession));
    } else {
        applyUserSession(null);
    }

    // ----------------------------------------------------
    // 15. INITIALIZATION LIFECYCLE RUN
    // ----------------------------------------------------
    populateLocations(countrySelect.value);
    translateUI(currentLanguage);

    // Initial backend API sync
    loadBackendData();
});

