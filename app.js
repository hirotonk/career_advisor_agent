document.addEventListener('DOMContentLoaded', () => {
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

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            const fileName = e.target.files[0].name;
            showUploadStatus(`Successfully loaded file: ${fileName}. Extracting career data...`);
            setTimeout(() => {
                showUploadStatus(`Career data extracted from ${fileName} successfully! You can now generate your resume.`, true);
                careerDataExtracted = true;
            }, 1500);
        }
    });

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

    // 3. Resume Builder Logic (Mock Generation)
    const generateResumeBtn = document.getElementById('generate-resume-btn');
    const generateHistoryBtn = document.getElementById('generate-history-btn');
    const previewContent = document.getElementById('document-preview-content');
    const targetRoleInput = document.getElementById('target-role');
    const downloadBtn = document.getElementById('download-btn');

    generateResumeBtn.addEventListener('click', () => {
        if (!careerDataExtracted) {
            alert("Please upload your career information in the Profile Info tab first.");
            return;
        }
        const role = targetRoleInput.value || "General Professional";
        previewContent.innerHTML = `<div style="text-align: center;"><i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 10px;"></i><p>AI is generating your Resume for ${role}...</p></div>`;
        
        setTimeout(() => {
            previewContent.innerHTML = `
                <h2 style="margin-bottom: 20px; border-bottom: 1px solid var(--glass-border); padding-bottom: 10px;">Resume: ${role}</h2>
                <h3 style="margin-top: 15px; color: var(--primary-color);">Professional Summary</h3>
                <p style="margin-bottom: 15px;">A highly motivated and experienced professional with a proven track record in delivering high-quality results. Adept at leveraging modern technologies and methodologies to solve complex problems and drive business growth.</p>
                <h3 style="margin-top: 15px; color: var(--primary-color);">Key Skills</h3>
                <ul style="margin-bottom: 15px; padding-left: 20px;">
                    <li>Project Management & Leadership</li>
                    <li>Technical Analysis & Problem Solving</li>
                    <li>Effective Communication & Team Collaboration</li>
                </ul>
                <h3 style="margin-top: 15px; color: var(--primary-color);">Experience</h3>
                <p><strong>Senior Consultant</strong> - ABC Tech (2020 - Present)</p>
                <p style="margin-bottom: 15px;">Led multiple cross-functional teams to deliver enterprise solutions on time and under budget.</p>
                <p><em>(This is AI-generated mock data based on your upload)</em></p>
            `;
            downloadBtn.disabled = false;
        }, 2000);
    });

    generateHistoryBtn.addEventListener('click', () => {
        if (!careerDataExtracted) {
            alert("Please upload your career information in the Profile Info tab first.");
            return;
        }
        previewContent.innerHTML = `<div style="text-align: center;"><i class="fa-solid fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 10px;"></i><p>AI is formatting your Work History...</p></div>`;
        
        setTimeout(() => {
            previewContent.innerHTML = `
                <h2 style="margin-bottom: 20px; border-bottom: 1px solid var(--glass-border); padding-bottom: 10px;">職務経歴書 (Work History)</h2>
                <p><strong>氏名:</strong> 山田 太郎</p>
                <p><strong>作成日:</strong> ${new Date().toLocaleDateString()}</p>
                <h3 style="margin-top: 20px; color: var(--secondary-color);">【職務要約】</h3>
                <p style="margin-bottom: 15px;">これまでIT業界において、システム開発からプロジェクトマネジメントまで幅広い業務を経験してまいりました。特に直近3年間は、新規サービスの立ち上げにおけるリードエンジニアとして、要件定義からリリースまでを牽引しました。</p>
                <h3 style="margin-top: 20px; color: var(--secondary-color);">【職務経歴】</h3>
                <div style="margin-bottom: 15px; padding: 15px; background: rgba(0,0,0,0.2); border-radius: 8px;">
                    <p><strong>2018年4月 - 現在: 株式会社XYZ</strong></p>
                    <p>事業内容: Webサービス開発 / 従業員数: 150名</p>
                    <p>【担当業務】</p>
                    <ul style="padding-left: 20px;">
                        <li>モダンなフロントエンド技術を用いたSPA開発</li>
                        <li>5名規模の開発チームのマネジメント</li>
                    </ul>
                </div>
            `;
            downloadBtn.disabled = false;
        }, 2000);
    });

    // 4. Consultation Chat Logic
    const chatInput = document.getElementById('chat-input');
    const sendChatBtn = document.getElementById('send-chat-btn');
    const chatMessages = document.getElementById('chat-messages');

    function appendMessage(text, isUser) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.innerHTML = isUser ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>';
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = 'message-bubble';
        bubbleDiv.textContent = text;
        
        msgDiv.appendChild(avatarDiv);
        msgDiv.appendChild(bubbleDiv);
        
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendChatBtn.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text) {
            appendMessage(text, true);
            chatInput.value = '';
            
            // Mock AI response
            setTimeout(() => {
                if (!careerDataExtracted) {
                    appendMessage("I see your question! To give you the best advice, please upload your career information in the 'Profile Info' tab first.", false);
                } else {
                    appendMessage("Based on your uploaded profile, your strong background in your field makes you a great fit for leadership roles. Would you like me to analyze a specific job description for you?", false);
                }
            }, 1000);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendChatBtn.click();
        }
    });
});
