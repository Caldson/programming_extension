def check_password_strength(p):
    return "低" if len(p) < 8 or p.isdigit() or p.isalpha() else "高" if any(c.isdigit() for c in p) and any(c.isalpha() for c in p) and any(not c.isalnum() for c in p) else "中"
print("密码强度为：" + check_password_strength(input("请输入密码："))) if __name__ == "__main__" else 0