# Simulación del Worker asíncrono para colas de tareas pesadas
def process_build_task(task_id: str, platform: str):
    print(f"[Worker] Procesando tarea programada {task_id} para {platform}")
    return {"task_id": task_id, "status": "SUCCESS", "artifact": f"bin/agent_{platform}"}