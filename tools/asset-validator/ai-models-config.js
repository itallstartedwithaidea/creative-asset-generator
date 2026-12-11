/**
 * AI Models Configuration
 * Centralized configuration for all AI models used across the Creative Asset Validator
 * Version: 1.2.0 - December 10, 2026
 * 
 * Updated with latest model IDs from official documentation:
 * - Gemini: https://ai.google.dev/gemini-api/docs
 * - GPT-6: https://developers.openai.com/api/docs/models
 * - Gemini Omni (video): https://ai.google.dev/gemini-api/docs/omni
 * - Claude: Anthropic API Reference
 * 
 * This file ensures all modules use the latest AI models consistently.
 */

(function() {
    'use strict';

    const VERSION = '1.2.0';

    // ============================================
    // LATEST AI MODELS CONFIGURATION
    // Based on official documentation as of December 2026
    // ============================================

    const AIModels = {

        // ============================================
        // GOOGLE GEMINI MODELS
        // Docs: https://ai.google.dev/gemini-api/docs
        // Context Window: 1M input / 65,536 output
        // ============================================
        gemini: {
            // Gemini 4 Carbon - Most capable for complex tasks
            pro: {
                id: 'gemini-4-carbon',
                name: 'Gemini 4 Carbon',
                subtitle: 'gemini-4-carbon',
                description: 'Most intelligent model for complex tasks requiring broad world knowledge and advanced reasoning',
                endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-4-carbon:generateContent',
                maxInputTokens: 1000000,
                maxOutputTokens: 64000,
                pricing: { input: 4, output: 20 }, // per 1M tokens
                capabilities: ['text', 'analysis', 'json', 'code', 'reasoning', 'vision', 'thinking'],
                thinkingLevels: ['low', 'medium', 'high'],
                defaultThinking: 'medium',
                icon: '🧠',
                color: '#4285f4'
            },
            
            // Gemini 3.8 Flash - Pro-level intelligence at Flash speed
            flash: {
                id: 'gemini-3.8-flash',
                name: 'Gemini 3.8 Flash',
                subtitle: 'gemini-3.8-flash',
                description: 'Pro-level intelligence at the speed and pricing of Flash',
                endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
                maxInputTokens: 1000000,
                maxOutputTokens: 64000,
                pricing: { input: 0.75, output: 3.75 }, // per 1M tokens, doubles on Jan 1, 2027
                capabilities: ['text', 'analysis', 'json', 'code', 'reasoning', 'vision', 'thinking'],
                thinkingLevels: ['low', 'medium', 'high'],
                defaultThinking: 'medium',
                icon: '⚡',
                color: '#4285f4'
            },

            // Gemini 3.5 Flash-Lite - fallback
            flashLite: {
                id: 'gemini-3.5-flash-lite',
                name: 'Gemini 3.5 Flash-Lite',
                subtitle: 'gemini-3.5-flash-lite',
                description: 'Fast, low-cost fallback for quick analysis',
                endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
                capabilities: ['text', 'analysis', 'json', 'code'],
                icon: '⚡',
                color: '#4285f4'
            }
        },

        // ============================================
        // GOOGLE IMAGEN / NANO BANANA MODELS
        // Docs: https://ai.google.dev/gemini-api/docs/imagen
        // ============================================
        imagen: {
            // Nano Banana - Fast image generation (Gemini 3.1 Flash Lite Image)
            nanoBanana: {
                id: 'gemini-3.1-flash-lite-image',
                name: 'Nano Banana',
                subtitle: 'gemini-3.1-flash-lite-image',
                description: 'Fast, efficient image generation',
                endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-image:generateContent',
                maxImages: 4,
                maxResolution: '1536x1536',
                capabilities: ['image-generation', 'image-editing'],
                icon: '🍌',
                color: '#fbbc04'
            },

            // Nano Banana Pro - Highest quality image generation (Gemini 3 Pro Image)
            nanoBananaPro: {
                id: 'gemini-3-pro-image',
                name: 'Nano Banana Pro',
                subtitle: 'gemini-3-pro-image',
                description: 'Highest quality image generation. 4K resolution. Google Search grounding. Thinking mode.',
                endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image:generateContent',
                maxImages: 8,
                maxResolution: '4096x4096',
                knowledgeCutoff: 'January 2025',
                pricing: { input: 2, imageOutput: 0.134 }, // per 1M tokens / per image
                capabilities: ['image-generation', 'image-editing', '4k', 'thinking', 'text-rendering', 'grounded-generation', 'conversational-editing'],
                aspectRatios: ['1:1', '3:4', '4:3', '9:16', '16:9'],
                imageSizes: ['1K', '2K', '4K'],
                icon: '🍌✨',
                color: '#fbbc04'
            },

            // Nano Banana 3 - image editing (replaces Imagen 3)
            nanoBanana3: {
                id: 'gemini-nano-banana-3',
                name: 'Nano Banana 3',
                subtitle: 'gemini-nano-banana-3',
                description: 'Image generation and editing',
                endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent',
                capabilities: ['image-generation', 'image-editing'],
                icon: '🎨',
                color: '#ea4335'
            }
        },

        // ============================================
        // GOOGLE GEMINI OMNI (Video Generation)
        // Replaces Veo. Docs: https://ai.google.dev/gemini-api/docs/omni
        // ============================================
        video: {
            omni: {
                id: 'gemini-omni-1.2-flash',
                name: 'Gemini Omni Flash',
                subtitle: 'gemini-omni-1.2-flash',
                description: 'Video generation with native audio, from text or an image. 3-15 seconds.',
                endpoint: 'https://generativelanguage.googleapis.com/v1beta/interactions',
                maxDuration: 15,
                resolutions: ['720p', '1080p'],
                capabilities: ['video-generation', 'native-audio', 'text-to-video', 'image-to-video'],
                aspectRatios: ['16:9', '9:16'],
                icon: '🎬',
                color: '#34a853'
            }
        },

        // ============================================
        // ANTHROPIC CLAUDE MODELS
        // Docs: https://docs.anthropic.com/en/docs/models
        // ============================================
        claude: {
            // Claude Opus 5.5 - Most capable
            opus: {
                id: 'claude-opus-5-5',
                name: 'Claude Opus 5.5',
                subtitle: 'claude-opus-5-5',
                description: 'Most capable Claude model for complex tasks and extended thinking',
                endpoint: 'https://api.anthropic.com/v1/messages',
                maxTokens: 32768,
                capabilities: ['text', 'analysis', 'vision', 'code', 'reasoning', 'extended-thinking'],
                icon: '🎭',
                color: '#d97706'
            },

            // Claude Sonnet 5.5 - Balanced performance
            sonnet: {
                id: 'claude-sonnet-5-5',
                name: 'Claude Sonnet 5.5',
                subtitle: 'claude-sonnet-5-5',
                description: 'Balanced performance and speed for most tasks',
                endpoint: 'https://api.anthropic.com/v1/messages',
                maxTokens: 16384,
                capabilities: ['text', 'analysis', 'vision', 'code'],
                icon: '📝',
                color: '#d97706'
            },

            // Claude Haiku 5.5 - Fast
            haiku: {
                id: 'claude-haiku-5-5',
                name: 'Claude Haiku 5.5',
                subtitle: 'claude-haiku-5-5',
                description: 'Fastest Claude model for quick responses',
                endpoint: 'https://api.anthropic.com/v1/messages',
                maxTokens: 8192,
                capabilities: ['text', 'analysis'],
                icon: '⚡',
                color: '#d97706'
            }
        },

        // ============================================
        // OPENAI GPT-6 MODELS
        // Docs: https://platform.openai.com/docs/models
        // ============================================
        openai: {
            // GPT-6.2 Sol - everyday work
            sol: {
                id: 'gpt-6.2-sol',
                snapshotId: 'gpt-6.2-sol',
                name: 'GPT-6.2 Sol',
                subtitle: 'gpt-6.2-sol',
                description: 'OpenAI model for everyday work. Balances quality and cost.',
                endpoint: 'https://api.openai.com/v1/chat/completions',
                maxInputTokens: 1050000,
                maxOutputTokens: 128000,
                knowledgeCutoff: 'June 1, 2026',
                pricing: { input: 2, output: 10 }, // per 1M tokens
                capabilities: ['text', 'analysis', 'vision', 'code', 'reasoning', 'structured-outputs'],
                reasoningEffort: ['low', 'medium', 'high', 'xhigh', 'max'],
                icon: '🤖',
                color: '#10a37f'
            },

            // GPT-6 Luna - Fast and cost-effective
            luna: {
                id: 'gpt-6-luna',
                name: 'GPT-6 Luna',
                subtitle: 'gpt-6-luna',
                description: 'Fast and cost-effective for simpler tasks',
                endpoint: 'https://api.openai.com/v1/chat/completions',
                maxOutputTokens: 128000,
                capabilities: ['text', 'analysis', 'code'],
                icon: '⚡',
                color: '#10a37f'
            }
        },

        // ============================================
        // CLOUDINARY AI
        // Docs: https://cloudinary.com/documentation/ai_in_action
        // ============================================
        cloudinary: {
            backgroundRemoval: {
                id: 'cloudinary_ai',
                name: 'Background Removal',
                description: 'AI-powered background removal',
                transformation: 'e_background_removal',
                capabilities: ['background-removal']
            },
            objectDetection: {
                id: 'cld-fashion',
                name: 'Object Detection',
                description: 'Detect objects in images',
                addon: 'cld-fashion',
                capabilities: ['object-detection', 'fashion']
            },
            autoTagging: {
                id: 'google_tagging',
                name: 'Auto-Tagging',
                description: 'AI-powered automatic tagging',
                addon: 'google_tagging',
                capabilities: ['auto-tagging', 'categorization']
            },
            moderation: {
                id: 'aws_rek_moderation',
                name: 'Content Moderation',
                description: 'Detect inappropriate content',
                addon: 'aws_rek_moderation',
                capabilities: ['moderation', 'nsfw-detection']
            },
            ocr: {
                id: 'ocr_text',
                name: 'OCR Text Detection',
                description: 'Extract text from images',
                addon: 'ocr_text',
                capabilities: ['ocr', 'text-extraction']
            },
            faceDetection: {
                id: 'adv_face',
                name: 'Face Detection',
                description: 'Detect and analyze faces',
                addon: 'adv_face',
                capabilities: ['face-detection', 'face-attributes']
            }
        },

        // ============================================
        // GOOGLE CLOUD VISION
        // Docs: https://cloud.google.com/vision/docs
        // ============================================
        googleVision: {
            labelDetection: {
                id: 'LABEL_DETECTION',
                name: 'Label Detection',
                description: 'Identify objects and scenes',
                maxResults: 20,
                capabilities: ['labels', 'objects', 'scenes']
            },
            textDetection: {
                id: 'TEXT_DETECTION',
                name: 'Text Detection',
                description: 'Extract text from images',
                capabilities: ['ocr', 'text-extraction']
            },
            faceDetection: {
                id: 'FACE_DETECTION',
                name: 'Face Detection',
                description: 'Detect faces and emotions',
                maxResults: 10,
                capabilities: ['face-detection', 'emotions', 'landmarks']
            },
            logoDetection: {
                id: 'LOGO_DETECTION',
                name: 'Logo Detection',
                description: 'Detect brand logos',
                maxResults: 10,
                capabilities: ['logo-detection', 'brand-recognition']
            },
            safeSearch: {
                id: 'SAFE_SEARCH_DETECTION',
                name: 'Safe Search',
                description: 'Detect adult/violent content',
                capabilities: ['content-moderation', 'nsfw-detection']
            },
            imageProperties: {
                id: 'IMAGE_PROPERTIES',
                name: 'Image Properties',
                description: 'Extract colors and properties',
                capabilities: ['colors', 'properties']
            },
            webDetection: {
                id: 'WEB_DETECTION',
                name: 'Web Detection',
                description: 'Find similar images online',
                capabilities: ['reverse-image-search', 'web-entities']
            }
        }
    };

    // ============================================
    // HELPER FUNCTIONS
    // ============================================

    /**
     * Get the best model for a specific task
     */
    function getModelForTask(task) {
        const taskModels = {
            // Text/Analysis tasks - Use Gemini Flash (fast) or Carbon (complex)
            'analysis': AIModels.gemini.flash,
            'text-generation': AIModels.gemini.flash,
            'json-extraction': AIModels.gemini.flash,
            'complex-reasoning': AIModels.gemini.pro,
            'code-generation': AIModels.openai.sol,
            
            // Image tasks - Use Nano Banana Pro for highest quality
            'image-generation': AIModels.imagen.nanoBananaPro,
            'image-editing': AIModels.imagen.nanoBananaPro,
            'image-analysis': AIModels.gemini.flash,
            
            // Video tasks
            'video-generation': AIModels.video.omni,
            'video-fast': AIModels.video.omni,
            'video-analysis': AIModels.gemini.flash,
            
            // Vision/Multimodal
            'vision': AIModels.openai.sol,
            'multimodal': AIModels.gemini.pro,
            
            // Cloud services
            'background-removal': AIModels.cloudinary.backgroundRemoval,
            'object-detection': AIModels.googleVision.labelDetection,
            'face-detection': AIModels.googleVision.faceDetection,
            'text-extraction': AIModels.googleVision.textDetection,
            'logo-detection': AIModels.googleVision.logoDetection,
            'content-moderation': AIModels.googleVision.safeSearch
        };

        return taskModels[task] || AIModels.gemini.flash;
    }

    /**
     * Get the Gemini endpoint URL for a specific model
     */
    function getGeminiEndpoint(modelKey = 'flash') {
        const model = AIModels.gemini[modelKey] || AIModels.gemini.flash;
        return model.endpoint;
    }

    /**
     * Get the Gemini model ID
     */
    function getGeminiModelId(modelKey = 'flash') {
        const model = AIModels.gemini[modelKey] || AIModels.gemini.flash;
        return model.id;
    }

    /**
     * Build Gemini API URL with key
     */
    function buildGeminiUrl(apiKey, modelKey = 'flash') {
        const modelId = getGeminiModelId(modelKey);
        return `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${apiKey}`;
    }

    /**
     * Get Claude model configuration
     */
    function getClaudeModel(tier = 'sonnet') {
        return AIModels.claude[tier] || AIModels.claude.sonnet;
    }

    /**
     * Get OpenAI model configuration
     */
    function getOpenAIModel(tier = 'sol') {
        return AIModels.openai[tier] || AIModels.openai.sol;
    }

    /**
     * Retired model IDs and what replaces them. Saved settings can still hold
     * an old ID, so every request goes through resolveModelId().
     */
    const RETIRED_MODELS = {
        'claude-sonnet-4-20250514': 'claude-sonnet-5-5',
        'claude-sonnet-4-5-20250929': 'claude-sonnet-5-5',
        'claude-opus-4-5-20250929': 'claude-opus-5-5',
        'claude-haiku-4-20250929': 'claude-haiku-5-5',
        'gpt-5.2': 'gpt-6.2-sol',
        'gpt-5.2-2025-12-11': 'gpt-6.2-sol',
        'gpt-5': 'gpt-6.2-sol',
        'gpt-4-turbo': 'gpt-6.2-sol',
        'gpt-4': 'gpt-6.2-sol',
        'gpt-5.4-mini': 'gpt-6-luna',
        'gpt-5-mini': 'gpt-6-luna',
        'gpt-4.1': 'gpt-6-luna',
        'gpt-4o': 'gpt-6-luna',
        'gpt-4o-mini': 'gpt-6-luna',
        'gemini-3-flash-preview': 'gemini-3.8-flash',
        'gemini-3.1-pro-preview': 'gemini-4-carbon',
        'gemini-3-pro-preview': 'gemini-4-carbon',
        'gemini-3-pro-image-preview': 'gemini-3-pro-image',
        'gemini-2.5-flash-image': 'gemini-3.1-flash-lite-image',
        'gemini-2.0-flash-exp': 'gemini-3.5-flash-lite',
        'imagen-3.0-generate-002': 'gemini-nano-banana-3',
        'veo-3.1-generate-preview': 'gemini-omni-1.2-flash',
        'veo-3.1-fast-generate-preview': 'gemini-omni-1.2-flash'
    };

    function resolveModelId(modelId) {
        return RETIRED_MODELS[modelId] || modelId;
    }

    function getOpenAIActualModelId(requestedModel) {
        const modelId = resolveModelId(requestedModel);
        return modelId?.startsWith('gpt-') ? modelId : 'gpt-6.2-sol';
    }

    /**
     * Claude request body. Current Claude models reject `temperature`, and they
     * think before answering, so max_tokens needs room for both.
     */
    function buildClaudeRequest({ model, messages, maxTokens = 8192 }) {
        return {
            model: resolveModelId(model) || AIModels.claude.sonnet.id,
            max_tokens: Math.max(maxTokens, 8192),
            messages
        };
    }

    /**
     * Text of a Claude reply. The first block can be a thinking block.
     */
    function getClaudeText(data) {
        if (data?.stop_reason === 'refusal') {
            throw new Error('Claude declined this request. Reword it and try again.');
        }
        return (data?.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
    }

    /**
     * OpenAI chat request body. GPT-6 models take no `temperature`, and reasoning
     * counts toward max_completion_tokens.
     */
    function buildOpenAIRequest({ model, messages, maxTokens = 8192, json = false }) {
        const modelId = getOpenAIActualModelId(model);
        return {
            model: modelId,
            messages,
            max_completion_tokens: Math.max(maxTokens, 8192),
            ...(json ? { response_format: { type: 'json_object' } } : {})
        };
    }

    /**
     * Make a video with Gemini Omni and return it as a Blob.
     * @param {object} o - apiKey, prompt, image ({ data, mimeType }, base64 without
     *   the data: prefix), aspectRatio (16:9 or 9:16), resolution, duration in seconds
     */
    async function generateVideo({ apiKey, prompt, image = null, aspectRatio = '16:9', resolution = '720p', duration = 8 }) {
        const BASE = 'https://generativelanguage.googleapis.com/v1beta';
        const headers = { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey };
        const seconds = Math.min(15, Math.max(3, Math.round(Number(duration) || 8)));

        const response = await fetch(`${BASE}/interactions`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                model: AIModels.video.omni.id,
                input: image
                    ? [{ type: 'image', data: image.data, mime_type: image.mimeType || 'image/jpeg' }, { type: 'text', text: prompt }]
                    : prompt,
                response_format: {
                    type: 'video',
                    aspect_ratio: aspectRatio === '9:16' ? '9:16' : '16:9',
                    resolution,
                    duration: `${seconds}s`,
                    delivery: 'uri'
                }
            })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.error?.message || `Video request failed (${response.status})`);
        }

        const video = data.output_video || (data.steps || [])
            .filter(step => step.type === 'model_output')
            .flatMap(step => step.content || [])
            .find(part => part.type === 'video');
        if (!video) {
            throw new Error('No video was returned. The prompt or image may have been blocked by safety filters.');
        }
        if (video.data) {
            return new Blob([Uint8Array.from(atob(video.data), c => c.charCodeAt(0))], { type: 'video/mp4' });
        }

        // Google processes the file before it can be downloaded.
        const fileId = video.uri?.match(/files\/([A-Za-z0-9_-]+)/)?.[1];
        if (!fileId) throw new Error('Google returned a video without a download link.');
        for (let i = 0; i < 60; i++) {
            const file = await (await fetch(`${BASE}/files/${fileId}`, { headers })).json();
            if (file.state === 'ACTIVE') break;
            if (file.state === 'FAILED') throw new Error('Google could not process the video.');
            if (i === 59) throw new Error('The video was not ready after 5 minutes.');
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
        const download = await fetch(`${BASE}/files/${fileId}:download?alt=media`, { headers });
        if (!download.ok) throw new Error(`Failed to download the video (${download.status})`);
        return download.blob();
    }

    /**
     * Get the video model configuration
     */
    function getVideoModel() {
        return AIModels.video.omni;
    }

    /**
     * Get Imagen/Nano Banana model configuration
     */
    function getImagenModel(quality = 'pro') {
        return quality === 'fast' ? AIModels.imagen.nanoBanana : AIModels.imagen.nanoBananaPro;
    }

    /**
     * Get Cloudinary AI capability
     */
    function getCloudinaryCapability(capability) {
        return AIModels.cloudinary[capability] || null;
    }

    /**
     * Get Google Vision feature
     */
    function getGoogleVisionFeature(feature) {
        return AIModels.googleVision[feature] || null;
    }

    /**
     * Build Google Vision request features array
     */
    function buildVisionFeatures(features = ['labelDetection', 'textDetection', 'faceDetection']) {
        return features.map(f => {
            const feature = AIModels.googleVision[f];
            if (!feature) return null;
            return {
                type: feature.id,
                maxResults: feature.maxResults || 10
            };
        }).filter(Boolean);
    }

    // ============================================
    // EXPORT
    // ============================================

    window.AIModels = {
        config: AIModels,
        version: VERSION,
        
        // Model getters
        getModelForTask,
        getGeminiEndpoint,
        getGeminiModelId,
        buildGeminiUrl,
        getClaudeModel,
        getOpenAIModel,
        getOpenAIActualModelId,
        getVideoModel,
        resolveModelId,
        buildClaudeRequest,
        getClaudeText,
        buildOpenAIRequest,
        generateVideo,
        getImagenModel,
        getCloudinaryCapability,
        getGoogleVisionFeature,
        buildVisionFeatures,

        // Quick access to models
        gemini: {
            pro: AIModels.gemini.pro,           // gemini-4-carbon
            flash: AIModels.gemini.flash,       // gemini-3.8-flash
            flashLite: AIModels.gemini.flashLite
        },
        imagen: {
            nanoBanana: AIModels.imagen.nanoBanana,           // gemini-3.1-flash-lite-image
            nanoBananaPro: AIModels.imagen.nanoBananaPro,     // gemini-3-pro-image
            nanoBanana3: AIModels.imagen.nanoBanana3
        },
        video: {
            omni: AIModels.video.omni
        },
        claude: {
            opus: AIModels.claude.opus,          // claude-opus-5-5
            sonnet: AIModels.claude.sonnet,      // claude-sonnet-5-5
            haiku: AIModels.claude.haiku         // claude-haiku-5-5
        },
        openai: {
            sol: AIModels.openai.sol,        // gpt-6.2-sol
            luna: AIModels.openai.luna
        },
        cloudinary: AIModels.cloudinary,
        googleVision: AIModels.googleVision
    };

    console.log(`🤖 AI Models Config loaded - v${VERSION}`);
    console.log('📊 Available Models:');
    console.log('   Gemini:', AIModels.gemini.pro.id, '|', AIModels.gemini.flash.id);
    console.log('   Imagen:', AIModels.imagen.nanoBananaPro.id);
    console.log('   Video:', AIModels.video.omni.id);
    console.log('   Claude:', AIModels.claude.opus.id);
    console.log('   OpenAI:', AIModels.openai.sol.id);

})();
