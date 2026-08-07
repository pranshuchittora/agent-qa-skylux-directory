import wave, struct, math, random

sample_rate = 44100
duration = 1.0  # seconds (longer tail)
num_samples = int(sample_rate * duration)

with wave.open('public/bat-hit.wav', 'w') as wav_file:
    wav_file.setnchannels(1)
    wav_file.setsampwidth(2)
    wav_file.setframerate(sample_rate)
    
    for i in range(num_samples):
        t = i / sample_rate
        
        # 1. The sharp "crack" of the willow (High freq noise, very fast decay)
        crack_env = math.exp(-80 * t)
        crack = random.uniform(-1, 1) * crack_env * 0.9
        
        # 2. The solid "thud" of the leather ball (Low freq sine sweep, medium decay)
        thud_env = math.exp(-15 * t)
        # Pitch drop from 250Hz down to 80Hz for impact feel
        freq = 80 + 170 * math.exp(-30 * t)
        thud = math.sin(2 * math.pi * freq * t) * thud_env * 0.7
        
        # 3. The ringing resonance of the wooden bat (Multiple wood tones)
        ring_env = math.exp(-6 * t)  # longer decay
        ring1 = math.sin(2 * math.pi * 650 * t) * 0.2
        ring2 = math.sin(2 * math.pi * 1200 * t) * 0.15
        ring3 = math.sin(2 * math.pi * 2400 * t) * 0.05
        ring = (ring1 + ring2 + ring3) * ring_env
        
        # 4. Tail / Stadium Reverb (noise with long decay)
        tail_env = math.exp(-3 * t) * (1 - math.exp(-50 * t)) # fades in quickly then out slowly
        tail = random.uniform(-1, 1) * tail_env * 0.05
        
        # Combine all acoustic elements
        sample = crack + thud + ring + tail
        
        # Soft clipping to prevent distortion
        sample = max(-1.0, min(1.0, sample))
        
        # Convert to 16-bit integer
        wav_file.writeframes(struct.pack('<h', int(sample * 32767.0)))
