import os

def list_directory(path: str = ".") -> dict:
    """Devuelve el contenido de un directorio seleccionado para auditoría."""
    try:
        target_path = os.path.abspath(path)
        items = os.listdir(target_path)
        
        contents = []
        for item in items:
            full_item_path = os.path.join(target_path, item)
            contents.append({
                "name": item,
                "is_dir": os.path.isdir(full_item_path),
                "size_bytes": os.path.getsize(full_item_path) if os.path.isfile(full_item_path) else 0
            })
        return {"status": "SUCCESS", "path": target_path, "files": contents}
    except Exception as e:
        return {"status": "ERROR", "message": str(e)}