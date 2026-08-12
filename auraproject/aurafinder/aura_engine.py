import base64
import cv2
import numpy as np
from deepface import DeepFace

# ---------------------------------------------------------
# COMPREHENSIVE AURA CATALOG (All Possible Combinations)
# ---------------------------------------------------------
AURA_CATALOG = {
    'happy': {
        'pure': [
            {
                'vibe': 'Solar Flare Aura ☀️',
                'base_points': 12000,
                'color': '#FFA500',
                'description': 'Pure charisma and optimism. You are operating at maximum radiance.'
            },
            {
                'vibe': 'Golden Radiant Aura ✨',
                'base_points': 10000,
                'color': '#FFD700',
                'description': 'Unstoppable high-frequency joy. Your warmth is magnetizing pure success.'
            }
        ],
        'with_surprise': [
            {
                'vibe': 'Eureka Euphoria Aura ⚡',
                'base_points': 15000,
                'color': '#FFE4B5',
                'description': 'A wave of sudden inspiration and excitement! A brilliant idea just sparked.'
            }
        ],
        'with_neutral': [
            {
                'vibe': 'Peaceful Zen Aura 🌿',
                'base_points': 8500,
                'color': '#90EE90',
                'description': 'Gentle contentment and inner harmony. Unshakable quiet confidence.'
            }
        ]
    },
    'neutral': {
        'pure': [
            {
                'vibe': 'Obsidian Focus Aura 💎',
                'base_points': 6500,
                'color': '#4B0082',
                'description': 'Laser precision mindset. You are analyzing everything with zero distraction.'
            },
            {
                'vibe': 'Sigma Mystic Aura 🐺',
                'base_points': 5000,
                'color': '#8A2BE2',
                'description': 'Unbothered, deeply focused, and operating on a higher wavelength.'
            }
        ],
        'with_happy': [
            {
                'vibe': 'Mona Lisa Smirk Aura 😏',
                'base_points': 7500,
                'color': '#BA55D3',
                'description': 'Subtle amusement detected. You know a secret that nobody else has figured out yet.'
            }
        ],
        'with_angry': [
            {
                'vibe': 'Cold Mastermind Aura 🧠',
                'base_points': 5500,
                'color': '#483D8B',
                'description': 'Calculated composure. Intense internal determination masked behind a calm exterior.'
            }
        ],
        'with_sad': [
            {
                'vibe': 'Twilight Empathy Aura 🌆',
                'base_points': 4000,
                'color': '#6A5ACD',
                'description': 'Quiet understanding. You are absorbing the energy around you thoughtfully.'
            }
        ]
    },
    'sad': {
        'pure': [
            {
                'vibe': 'Midnight Indigo Aura 🌙',
                'base_points': -300,
                'color': '#191970',
                'description': 'Pensive and reflective frequency. Great artistic breakthroughs happen in this realm.'
            },
            {
                'vibe': 'Rainy Nostalgic Aura 🌧️',
                'base_points': -500,
                'color': '#4682B4',
                'description': 'Deep emotional depth. Time to rest, reset, and protect your inner energy.'
            }
        ],
        'with_neutral': [
            {
                'vibe': 'Stoic Resilient Aura 🛡️',
                'base_points': 2000,
                'color': '#708090',
                'description': 'Quiet endurance. Processing deep thoughts with remarkable strength and composure.'
            }
        ],
        'with_fear': [
            {
                'vibe': 'Fragile Glass Aura 🧊',
                'base_points': -1000,
                'color': '#87CEFA',
                'description': 'Vulnerable and highly sensitive state. Be gentle with yourself right now.'
            }
        ]
    },
    'angry': {
        'pure': [
            {
                'vibe': 'Crimson Inferno Aura 🌋',
                'base_points': 4000,
                'color': '#DC143C',
                'description': 'Unstoppable willpower. Locked in with high determination and zero tolerance for excuses.'
            },
            {
                'vibe': 'Fiery Boss-Mode Aura 🔥',
                'base_points': 3000,
                'color': '#FF4500',
                'description': 'Raw intensity and fierce drive. Channel this power into smashing your goals.'
            }
        ],
        'with_surprise': [
            {
                'vibe': 'Shockwave Energy Aura 🌩️',
                'base_points': 4500,
                'color': '#FF6347',
                'description': 'Fiery alertness combined with sudden realization. Ready for immediate action.'
            }
        ],
        'with_disgust': [
            {
                'vibe': 'Venomous Rebellion Aura 🐍',
                'base_points': 2500,
                'color': '#8B0000',
                'description': 'Absolute rejection of toxicity. You are setting fierce, uncrossable boundaries.'
            }
        ]
    },
    'surprise': {
        'pure': [
            {
                'vibe': 'Quantum Leap Aura 🌌',
                'base_points': 9500,
                'color': '#7FFFD4',
                'description': 'Wide-eyed wonder and curiosity. Your perception is expanding in real-time.'
            },
            {
                'vibe': 'Electric Cosmic Aura ⚡',
                'base_points': 8000,
                'color': '#00FFFF',
                'description': 'High frequency, mind blown! You just stumbled into an unexpected plot twist.'
            }
        ],
        'with_happy': [
            {
                'vibe': 'Starlight Miracle Aura 🌟',
                'base_points': 11000,
                'color': '#E0FFFF',
                'description': 'Delightful shock! A beautifully unexpected manifestation just arrived.'
            }
        ],
        'with_fear': [
            {
                'vibe': 'Static Alert Aura 📡',
                'base_points': 2000,
                'color': '#ADD8E6',
                'description': 'Startled and highly vigilant. Your survival instincts are instantly scanning the room.'
            }
        ]
    },
    'fear': {
        'pure': [
            {
                'vibe': 'Phantom Echo Aura 👻',
                'base_points': 500,
                'color': '#696969',
                'description': 'A surge of adrenaline. You are sensing things beyond the standard frequencies.'
            },
            {
                'vibe': 'Mystic Shadow Aura 🌫️',
                'base_points': 1000,
                'color': '#A9A9A9',
                'description': 'Hyper-awareness and sharp instincts. Your intuition is operating on overdrive.'
            }
        ],
        'with_surprise': [
            {
                'vibe': 'Adrenaline Rush Aura 🏁',
                'base_points': 1500,
                'color': '#D3D3D3',
                'description': 'Heart pounding. You are bracing for impact in a highly unpredictable environment.'
            }
        ],
        'with_sad': [
            {
                'vibe': 'Weeping Willow Aura 🍃',
                'base_points': -800,
                'color': '#778899',
                'description': 'Anxious and burdened. Ground yourself—this storm will eventually pass.'
            }
        ]
    },
    'disgust': {
        'pure': [
            {
                'vibe': 'Biohazard Quarantine Aura ☢️',
                'base_points': -1500,
                'color': '#00FF00',
                'description': 'Total repulsion. Your energy shield is actively repelling something highly unfavorable.'
            },
            {
                'vibe': 'Neon Acid Aura ☣️',
                'base_points': -1000,
                'color': '#32CD32',
                'description': 'Uncompromising standards. You possess absolute zero tolerance for bad vibes or fake energy.'
            }
        ],
        'with_angry': [
            {
                'vibe': 'Toxic Avenger Aura 🦂',
                'base_points': 1000,
                'color': '#556B2F',
                'description': 'Fiercely judgmental and ready to eliminate nonsense from your immediate vicinity.'
            }
        ]
    },
    'negative_void': {
        'pure': [
            {
                'vibe': 'Abyssal Storm Aura 🌪️',
                'base_points': -20000,
                'color': '#2C003E',
                'description': 'Chaotic, turbulent, and deeply overwhelming energy. Ground yourself immediately.'
            },
            {
                'vibe': 'Eclipse Void Aura 🌑',
                'base_points': -15000,
                'color': '#1A1A1D',
                'description': 'Absolute negative energy overload. A heavy, consuming frequency. Time to initiate a total system reset.'
            }
        ]
    }
}


def analyze_aura(image_data):
    try:
        # 1. Decode Base64 payload
        if ',' in image_data:
            encoded_data = image_data.split(',')[1]
        else:
            encoded_data = image_data

        nparr = np.frombuffer(base64.b64decode(encoded_data), np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            return {'error': 'Invalid image format received.'}

        # 2. SPEED OPTIMIZATION
        img_fast = cv2.resize(img, (480, 360))

        # 3. DYNAMIC AI FACE TRACKING
        results = DeepFace.analyze(
            img_fast, 
            actions=['emotion'], 
            enforce_detection=False, 
            detector_backend='mtcnn'
        )
        
        emotions = results[0]['emotion']

        # 4. Check for Complete Negative Aura trigger
        negative_score = emotions.get('angry', 0) + emotions.get('sad', 0) + emotions.get('fear', 0) + emotions.get('disgust', 0)
        
        # Sort emotions by confidence score
        sorted_emotions = sorted(emotions.items(), key=lambda x: x[1], reverse=True)
        primary_emotion, primary_score = sorted_emotions[0]
        secondary_emotion, secondary_score = sorted_emotions[1]

        # Smart override: Only favor subtle smiles if the main emotion is neutral
        if primary_emotion == 'neutral' and emotions.get('happy', 0) > 25:
            secondary_emotion = primary_emotion
            secondary_score = primary_score
            primary_emotion = 'happy'
            primary_score = emotions['happy']

        # Apply Complete Negative Aura if toxicity is > 85%
        if negative_score > 85:
            primary_emotion = 'negative_void'
            primary_score = negative_score
            secondary_emotion = 'none'

        # 5. Lookup dynamic aura match
        category = AURA_CATALOG.get(primary_emotion, AURA_CATALOG['neutral'])
        
        # Check if a hybrid combination exists
        blend_key = f"with_{secondary_emotion}"
        if secondary_score > 15.0 and blend_key in category:
            variant_pool = category[blend_key]
        else:
            variant_pool = category.get('pure', category['pure'])

        # 6. DETERMINISTIC SELECTION (No more randomness)
        # Sort the pool by base_points descending to ensure structure
        variant_pool = sorted(variant_pool, key=lambda x: x['base_points'], reverse=True)
        
        # If the primary emotion is very strong (>= 85%), pick the most intense aura (Index 0)
        # Otherwise, pick the milder one (Index 1). If only 1 variant exists, default to 0.
        if primary_score >= 85.0 or len(variant_pool) == 1:
            selected_aura = variant_pool[0]
        else:
            selected_aura = variant_pool[1]

        # 7. Calculate dynamic points
        if primary_emotion in ['sad', 'disgust', 'negative_void']:
            calculated_points = selected_aura['base_points'] - int(primary_score * 35)
        else:
            calculated_points = selected_aura['base_points'] + int(primary_score * 35)
            
        points_formatted = f"+{calculated_points:,}" if calculated_points >= 0 else f"{calculated_points:,}"

        # Format emotion string cleanly
        displayed_emotion = f"{primary_emotion}"
        if primary_emotion != 'negative_void' and secondary_score > 15.0:
            displayed_emotion += f" + {secondary_emotion}"

        return {
            'vibe': selected_aura['vibe'],
            'points': points_formatted,
            'color': selected_aura['color'],
            'description': selected_aura['description'],
            'emotion': displayed_emotion,
            'confidence': f"{round(primary_score, 1)}%"
        }

    except Exception as e:
        return {'error': str(e)}