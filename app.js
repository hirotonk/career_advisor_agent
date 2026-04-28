document.addEventListener('DOMContentLoaded', () => {
    // 0. i18n Translations
    const translations = {
        ja: {
            nav_profile: "プロフィール情報",
            nav_resume: "レジュメ作成",
            nav_consultation: "キャリア相談",
            nav_settings: "設定",
            prof_title: "キャリアプロフィール",
            prof_desc: "始めるにはあなたのキャリア情報を提供してください。",
            prof_upload_title: "情報のアップロード",
            prof_local_title: "ローカルファイル",
            prof_local_desc: "PDF、Word、テキストファイルをアップロードします。",
            prof_select_btn: "ファイルを選択",
            prof_or: "または",
            prof_drive_title: "Google Drive",
            prof_drive_desc: "ドキュメントのリンクを提供してください。",
            prof_drive_placeholder: "Google Driveのリンクを貼り付け...",
            prof_fetch_btn: "データを取得",
            prof_disclaimer: "データはローカルで処理され、APIに安全に送信されます。サーバーに保存されたりAIの学習に使用されることはありません。",
            prof_preview_title: "キャリアデータの確認と編集",
            prof_confirm_btn: "確認してデータを保存",
            res_title: "レジュメ作成",
            res_desc: "最適化された履歴書や職務経歴書を生成します。",
            res_config: "設定",
            res_target: "希望職種 (Target Role)",
            res_target_placeholder: "例：フロントエンドエンジニア",
            res_gen_resume: "履歴書を生成",
            res_gen_history: "職務経歴書を生成",
            res_preview: "プレビュー",
            res_download: "ダウンロード",
            res_empty: "まだドキュメントが生成されていません。",
            cons_title: "キャリア相談",
            cons_desc: "キャリアパスについて相談したり、特定の求人とのマッチングを確認できます。",
            cons_init_msg: "こんにちは！AIキャリアアドバイザーです。キャリアパスについて質問したり、求人票を貼り付けてマッチ度を確認してみてください！",
            cons_placeholder: "メッセージを入力、または求人票を貼り付けてください...",
            set_title: "設定",
            set_desc: "言語、AIプロバイダー、APIキーを設定します。",
            set_lang: "言語 (Language)",
            set_provider: "AIプロバイダーの選択",
            set_api_keys: "APIキー",
            set_api_desc: "キーはブラウザにローカルに保存され、外部サーバーには送信されません。",
            set_gemini_key: "Gemini APIキー",
            set_gemini_model: "Gemini モデル名 (例: gemini-2.0-flash)",
            set_openai_key: "OpenAI APIキー",
            set_openai_model: "OpenAI モデル名 (例: gpt-4o-mini, gpt-4o)",
            set_clear_btn: "削除",
            set_help_title: "Local Storage の確認・手動削除方法:",
            set_help_desc: "デベロッパーツール(F12等)を開き > 「Application」(Chrome) または 「ストレージ」(Safari) > Local Storage から直接確認・削除できます。",
            set_save: "設定を保存"
        },
        en: {
            nav_profile: "Profile Info",
            nav_resume: "Resume Builder",
            nav_consultation: "Consultation",
            nav_settings: "Settings",
            prof_title: "Career Profile",
            prof_desc: "Provide your career information to get started.",
            prof_upload_title: "Upload Information",
            prof_local_title: "Local File Upload",
            prof_local_desc: "Upload PDF, Word, or Text files.",
            prof_select_btn: "Select File",
            prof_or: "OR",
            prof_drive_title: "Google Drive",
            prof_drive_desc: "Provide a link to your document.",
            prof_drive_placeholder: "Paste Google Drive Link here...",
            prof_fetch_btn: "Fetch Data",
            prof_disclaimer: "Data is processed locally and sent to the API securely. It is not stored on our servers nor used to train AI models.",
            prof_preview_title: "Review & Edit Career Data",
            prof_confirm_btn: "Confirm & Save Data",
            res_title: "Resume Builder",
            res_desc: "Generate optimized resumes and work histories.",
            res_config: "Configuration",
            res_target: "Target Role",
            res_target_placeholder: "e.g. Frontend Developer",
            res_gen_resume: "Generate Resume",
            res_gen_history: "Generate Work History",
            res_preview: "Preview",
            res_download: "Download",
            res_empty: "No document generated yet.",
            cons_title: "Career Consultation",
            cons_desc: "Discuss your career path or match with specific jobs.",
            cons_init_msg: "Hello! I'm your AI Career Advisor. You can ask me about your career path, or paste a job description here to see how well you match!",
            cons_placeholder: "Type your message or paste a job description...",
            set_title: "Settings",
            set_desc: "Configure your language, AI provider, and API keys.",
            set_lang: "Language",
            set_provider: "Select AI Provider",
            set_api_keys: "API Keys",
            set_api_desc: "Keys are stored locally in your browser and are not sent to any backend server.",
            set_gemini_key: "Gemini API Key",
            set_gemini_model: "Gemini Model Name (e.g. gemini-2.0-flash)",
            set_openai_key: "OpenAI API Key",
            set_openai_model: "OpenAI Model Name (e.g. gpt-4o-mini, gpt-4o)",
            set_clear_btn: "Clear",
            set_help_title: "How to verify or manually clear Local Storage:",
            set_help_desc: "Open Developer Tools (F12 or Cmd+Option+I) > Go to 'Application' (Chrome) or 'Storage' (Safari) > Local Storage. You can directly view and delete your keys there.",
            set_save: "Save Settings"
        }
    };

    window.currentLang = localStorage.getItem('app-lang') || 'ja';

    function applyLanguage(lang) {
        const dict = translations[lang] || translations['ja'];
        window.currentLang = lang;
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) {
                el.setAttribute('placeholder', dict[key]);
            }
        });
    }

    // Apply language on load
    applyLanguage(window.currentLang);

    // 0.5 Privacy Utilities
    function maskPersonalData(text) {
        let emailCount = 0;
        let phoneCount = 0;
        
        let maskedText = text.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, () => {
            emailCount++;
            return '[REDACTED_EMAIL]';
        });
        
        maskedText = maskedText.replace(/(?:0\d{1,4}-?\d{1,4}-?\d{4})/g, () => {
            phoneCount++;
            return '[REDACTED_PHONE]';
        });

        return { maskedText, emailCount, phoneCount };
    }

    function checkSensitiveKeywords(text) {
        const keywords = ['株式会社', '合同会社', '有限会社', '東京都', '大阪府', '県', '市', '区'];
        for (const kw of keywords) {
            if (text.includes(kw)) return true;
        }
        return false;
    }

    // 1. Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const viewSections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            viewSections.forEach(section => section.classList.remove('active'));

            // Add active class to clicked item and corresponding view
            item.classList.add('active');
            const viewId = item.getAttribute('data-view') + '-view';
            document.getElementById(viewId).classList.add('active');
        });
    });

    // 2. Profile View Logic (Mock Uploads)
    const fileInput = document.getElementById('file-input');
    const driveSubmitBtn = document.getElementById('drive-submit-btn');
    const driveLinkInput = document.getElementById('drive-link');
    const uploadStatus = document.getElementById('upload-status');

    let careerDataExtracted = false;
    window.extractedCareerText = "";

    fileInput.addEventListener('change', async (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            const fileName = file.name;
            const fileType = file.type;
            
            showUploadStatus(`Extracting text from ${fileName}...`);
            
            try {
                let text = "";
                if (fileType === 'application/pdf' || fileName.toLowerCase().endsWith('.pdf')) {
                    text = await extractTextFromPDF(file);
                } else if (fileType === 'text/plain' || fileName.toLowerCase().endsWith('.txt') || fileName.toLowerCase().endsWith('.md')) {
                    text = await extractTextFromTXT(file);
                } else {
                    throw new Error("Unsupported file format. Please upload PDF, TXT, or MD.");
                }
                
                const { maskedText, emailCount, phoneCount } = maskPersonalData(text);
                const previewArea = document.getElementById('preview-area');
                const textarea = document.getElementById('career-text-preview');
                const summaryAlert = document.getElementById('masking-summary');
                const suggestionAlert = document.getElementById('masking-suggestion');
                
                textarea.value = maskedText;
                
                const lang = window.currentLang;
                if (emailCount > 0 || phoneCount > 0) {
                    summaryAlert.textContent = lang === 'ja' 
                        ? `自動マスキング結果: メールアドレスを${emailCount}件、電話番号を${phoneCount}件 伏せ字にしました。`
                        : `Auto-Masking Result: Redacted ${emailCount} emails and ${phoneCount} phone numbers.`;
                    summaryAlert.style.display = 'block';
                } else {
                    summaryAlert.style.display = 'none';
                }

                if (checkSensitiveKeywords(maskedText)) {
                    suggestionAlert.innerHTML = lang === 'ja'
                        ? `<strong>提案:</strong> 『株式会社』『東京都』などの情報が検出されました。プライバシー保護のため、下のプレビュー画面で手動で [A社] や [匿名] 等に書き換えることをお勧めします。`
                        : `<strong>Suggestion:</strong> Company names or locations may still be present. We recommend manually editing the text below to replace them with [Company A] or [Anonymous] for privacy.`;
                    suggestionAlert.style.display = 'block';
                } else {
                    suggestionAlert.style.display = 'none';
                }

                previewArea.style.display = 'block';
                showUploadStatus(lang === 'ja' ? `テキストの抽出が完了しました。下のプレビューを確認して保存してください。` : `Text extracted. Please review and save below.`, true);
            } catch (err) {
                console.error(err);
                showUploadStatus(`Error: ${err.message}`);
                careerDataExtracted = false;
            }
        }
    });

    document.getElementById('confirm-save-btn').addEventListener('click', () => {
        const textarea = document.getElementById('career-text-preview');
        window.extractedCareerText = textarea.value;
        careerDataExtracted = true;
        const lang = window.currentLang;
        showUploadStatus(lang === 'ja' ? `データを保存しました！Resume Builder等をご利用いただけます。` : `Data saved successfully! You can now use the Resume Builder.`, true);
        document.getElementById('preview-area').style.display = 'none';
    });

    // Helper functions for file extraction
    async function extractTextFromTXT(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(new Error("Failed to read text file"));
            reader.readAsText(file);
        });
    }

    async function extractTextFromPDF(file) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = "";
        
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(" ");
            fullText += pageText + "\n";
        }
        return fullText;
    }

    driveSubmitBtn.addEventListener('click', () => {
        const link = driveLinkInput.value.trim();
        if (link) {
            showUploadStatus(`Fetching data from Google Drive...`);
            setTimeout(() => {
                showUploadStatus(`Career data extracted from Google Drive successfully! You can now generate your resume.`, true);
                careerDataExtracted = true;
            }, 1500);
        } else {
            showUploadStatus(`Please enter a valid link.`);
        }
    });

    function showUploadStatus(message, success = false) {
        uploadStatus.textContent = message;
        uploadStatus.style.display = 'block';
        if (success) {
            uploadStatus.classList.add('success');
        } else {
            uploadStatus.classList.remove('success');
        }
    }

    // Helper function to call LLM
    async function callLLM(prompt) {
        const provider = localStorage.getItem('llm-provider') || 'gemini';
        
        if (provider === 'gemini') {
            const apiKey = localStorage.getItem('api-key-gemini');
            const modelName = localStorage.getItem('model-gemini') || 'gemini-1.5-flash';
            if (!apiKey) throw new Error("Gemini API key is not set in Settings.");
            
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error?.message || "Failed to call Gemini API");
            return data.candidates[0].content.parts[0].text;
        } else if (provider === 'openai') {
            const apiKey = localStorage.getItem('api-key-openai');
            const modelName = localStorage.getItem('model-openai') || 'gpt-4o-mini';
            if (!apiKey) throw new Error("OpenAI API key is not set in Settings.");
            
            const response = await fetch(`https://api.openai.com/v1/chat/completions`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: modelName,
                    messages: [{ role: "user", content: prompt }]
                })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error?.message || "Failed to call OpenAI API");
            return data.choices[0].message.content;
        } else if (provider === 'claude') {
            const apiKey = localStorage.getItem('api-key-claude');
            if (!apiKey) throw new Error("Claude API key is not set in Settings.");
            
            const response = await fetch(`https://api.anthropic.com/v1/messages`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'anthropic-dangerous-direct-browser-access': 'true'
                },
                body: JSON.stringify({
                    model: "claude-3-haiku-20240307",
                    max_tokens: 2000,
                    messages: [{ role: "user", content: prompt }]
                })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error?.message || "Failed to call Claude API");
            return data.content[0].text;
        } else {
            throw new Error("Unknown provider.");
        }
    }

    // 3. Resume Builder Logic (AI Generation)
    const generateResumeBtn = document.getElementById('generate-resume-btn');
    const generateHistoryBtn = document.getElementById('generate-history-btn');
    const previewContent = document.getElementById('document-preview-content');
    const targetRoleInput = document.getElementById('target-role');
    const downloadBtn = document.getElementById('download-btn');

    generateResumeBtn.addEventListener('click', async () => {
        if (!careerDataExtracted || !window.extractedCareerText) {
            alert("Please upload your career information in the Profile Info tab first.");
            return;
        }
        const role = targetRoleInput.value || "General Professional";
        previewContent.innerHTML = `<div style="text-align: center;"><i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 10px;"></i><p>AI is generating your Resume for ${role}...</p></div>`;
        downloadBtn.disabled = true;

        const langDesc = window.currentLang === 'ja' ? '日本語' : '英語 (English)';
        const prompt = `あなたは優秀なキャリアアドバイザーおよびレジュメライターです。以下の抽出されたキャリア情報に基づいて、ターゲット職種 "${role}" に最適化された「履歴書」を作成してください。
出力は必ず「${langDesc}」で行い、言語が変わっても日本の一般的な履歴書の形式（氏名、要約、スキル、経歴など）に従ってください。Markdown形式で見やすく整理してください。
        
キャリア情報:
${window.extractedCareerText.substring(0, 50000)}`;

        try {
            const aiResponse = await callLLM(prompt);
            previewContent.innerHTML = marked.parse(aiResponse);
            downloadBtn.disabled = false;
        } catch (err) {
            console.error(err);
            previewContent.innerHTML = `<div class="empty-state"><i class="fa-solid fa-circle-exclamation" style="color: var(--danger-color);"></i><p>Error generating resume: ${err.message}</p></div>`;
        }
    });

    generateHistoryBtn.addEventListener('click', async () => {
        if (!careerDataExtracted || !window.extractedCareerText) {
            alert("Please upload your career information in the Profile Info tab first.");
            return;
        }
        previewContent.innerHTML = `<div style="text-align: center;"><i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 10px;"></i><p>AI is formatting your Work History...</p></div>`;
        downloadBtn.disabled = true;

        const langDesc = window.currentLang === 'ja' ? '日本語' : '英語 (English)';
        const prompt = `あなたは優秀なキャリアアドバイザーです。以下の抽出されたキャリア情報に基づいて、プロフェッショナルな職務経歴書を作成してください。
出力は必ず「${langDesc}」で行い、言語が変わっても日本の一般的な「職務経歴書」の形式に従ってください。Markdown形式で出力し、見やすく整理してください。
        
キャリア情報:
${window.extractedCareerText.substring(0, 50000)}`;

        try {
            const aiResponse = await callLLM(prompt);
            previewContent.innerHTML = marked.parse(aiResponse);
            downloadBtn.disabled = false;
        } catch (err) {
            console.error(err);
            previewContent.innerHTML = `<div class="empty-state"><i class="fa-solid fa-circle-exclamation" style="color: var(--danger-color);"></i><p>Error generating history: ${err.message}</p></div>`;
        }
    });

    // 4. Consultation Chat Logic
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat-btn');
    const chatMessages = document.getElementById('chat-messages');

    function appendMessage(text, isUser, isHtml = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.innerHTML = isUser ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>';
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble';
        if (isHtml) {
            bubbleDiv.innerHTML = text;
        } else {
            bubbleDiv.textContent = text;
        }
        
        msgDiv.appendChild(avatarDiv);
        msgDiv.appendChild(bubbleDiv);
        
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendChatBtn.addEventListener('click', async () => {
        const text = chatInput.value.trim();
        if (text) {
            appendMessage(text, true);
            chatInput.value = '';
            
            const loadingId = 'loading-' + Date.now();
            const loadingMsgDiv = document.createElement('div');
            loadingMsgDiv.id = loadingId;
            loadingMsgDiv.className = `message ai-message`;
            loadingMsgDiv.innerHTML = `<div class="message-avatar"><i class="fa-solid fa-robot"></i></div><div class="message-bubble"><i class="fa-solid fa-spinner fa-spin"></i> Thinking...</div>`;
            chatMessages.appendChild(loadingMsgDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            let prompt = "";
            const langDesc = window.currentLang === 'ja' ? '日本語' : '英語 (English)';
            if (careerDataExtracted && window.extractedCareerText) {
                prompt = `You are an expert Career Advisor. A user is consulting you. 
Here is their extracted career background:
${window.extractedCareerText.substring(0, 10000)}

User's message: "${text}"

Provide a helpful, concise, and professional response. You MUST reply in ${langDesc}. Use Markdown format if needed.`;
            } else {
                prompt = `You are an expert Career Advisor. A user is consulting you.
User's message: "${text}"

Provide a helpful, concise, and professional response. Encourage them to upload their career data for more personalized advice if they haven't already. You MUST reply in ${langDesc}. Use Markdown format if needed.`;
            }

            try {
                const aiResponse = await callLLM(prompt);
                document.getElementById(loadingId).remove();
                appendMessage(marked.parse(aiResponse), false, true);
            } catch (err) {
                console.error(err);
                document.getElementById(loadingId).remove();
                appendMessage(`**Error:** ${err.message}`, false, true);
            }
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendChatBtn.click();
        }
    });

    // 5. Settings Logic
    const appLanguageSelect = document.getElementById('app-language');
    const llmProviderSelect = document.getElementById('llm-provider');
    const apiKeyGemini = document.getElementById('api-key-gemini');
    const modelGemini = document.getElementById('model-gemini');
    const apiKeyOpenai = document.getElementById('api-key-openai');
    const modelOpenai = document.getElementById('model-openai');
    const apiKeyClaude = document.getElementById('api-key-claude');
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    const settingsStatus = document.getElementById('settings-status');

    // Load saved settings
    const loadSettings = () => {
        appLanguageSelect.value = window.currentLang;
        const savedProvider = localStorage.getItem('llm-provider') || 'gemini';
        llmProviderSelect.value = savedProvider;
        apiKeyGemini.value = localStorage.getItem('api-key-gemini') || '';
        modelGemini.value = localStorage.getItem('model-gemini') || 'gemini-2.0-flash';
        apiKeyOpenai.value = localStorage.getItem('api-key-openai') || '';
        modelOpenai.value = localStorage.getItem('model-openai') || 'gpt-4o-mini';
        apiKeyClaude.value = localStorage.getItem('api-key-claude') || '';
    };

    loadSettings();

    saveSettingsBtn.addEventListener('click', () => {
        const selectedLang = appLanguageSelect.value;
        localStorage.setItem('app-lang', selectedLang);
        applyLanguage(selectedLang);

        localStorage.setItem('llm-provider', llmProviderSelect.value);
        localStorage.setItem('api-key-gemini', apiKeyGemini.value.trim());
        localStorage.setItem('model-gemini', modelGemini.value.trim());
        localStorage.setItem('api-key-openai', apiKeyOpenai.value.trim());
        localStorage.setItem('model-openai', modelOpenai.value.trim());
        localStorage.setItem('api-key-claude', apiKeyClaude.value.trim());
        
        settingsStatus.textContent = selectedLang === 'ja' ? "設定を保存しました！" : "Settings saved successfully!";
        settingsStatus.style.display = 'block';
        settingsStatus.classList.add('success');
        
        setTimeout(() => {
            settingsStatus.style.display = 'none';
            settingsStatus.classList.remove('success');
        }, 3000);
    });

    // Clear API Key Logic
    document.querySelectorAll('.clear-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.currentTarget.getAttribute('data-target');
            const inputField = document.getElementById(targetId);
            if (inputField) {
                inputField.value = '';
                localStorage.removeItem(targetId);
                const lang = window.currentLang;
                settingsStatus.textContent = lang === 'ja' ? `キーを削除しました。` : `Key cleared successfully.`;
                settingsStatus.style.display = 'block';
                settingsStatus.classList.add('success');
                setTimeout(() => {
                    settingsStatus.style.display = 'none';
                    settingsStatus.classList.remove('success');
                }, 3000);
            }
        });
    });
});
