import modal

MODEL = "Qwen/Qwen3-8B"
vllm_image = modal.Image.debian_slim(python_version="3.12").pip_install("vllm", "huggingface_hub[hf_transfer]")
cache = modal.Volume.from_name("hf-cache", create_if_missing=True)
app = modal.App("my-llm")

@app.function(image=vllm_image, gpu="T4", scaledown_window=300, timeout=600,
              volumes={"/root/.cache/huggingface": cache},
              secrets=[modal.Secret.from_name("my-llm-key")])
@modal.concurrent(max_inputs=16)
@modal.web_server(port=8000, startup_timeout=600)
def serve():
    import subprocess
    subprocess.Popen(f"vllm serve {MODEL} --host 0.0.0.0 --port 8000 --api-key $API_KEY", shell=True)