#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import sys
import subprocess
from datetime import datetime

def display_header():
    """عرض رأس التطبيق"""
    print("=" * 50)
    print("        🖥️  تطبيق التيرمنال البسيط  🖥️")
    print("=" * 50)
    print(f"التاريخ والوقت: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"المجلد الحالي: {os.getcwd()}")
    print("=" * 50)

def list_files():
    """عرض الملفات في المجلد الحالي"""
    try:
        files = os.listdir('.')
        if files:
            print("\n📁 الملفات والمجلدات:")
            for i, file in enumerate(files, 1):
                if os.path.isdir(file):
                    print(f"  {i}. 📁 {file}/")
                else:
                    print(f"  {i}. 📄 {file}")
        else:
            print("\n📭 المجلد فارغ")
    except Exception as e:
        print(f"❌ خطأ في قراءة الملفات: {e}")

def show_system_info():
    """عرض معلومات النظام"""
    print("\n💻 معلومات النظام:")
    print(f"  نظام التشغيل: {os.name}")
    print(f"  Python Version: {sys.version.split()[0]}")
    print(f"  المجلد الحالي: {os.getcwd()}")

def execute_command(command):
    """تنفيذ أمر في التيرمنال"""
    try:
        print(f"\n⚡ تنفيذ الأمر: {command}")
        result = subprocess.run(command, shell=True, capture_output=True, text=True)
        
        if result.stdout:
            print("📤 النتيجة:")
            print(result.stdout)
        
        if result.stderr:
            print("⚠️ تحذيرات/أخطاء:")
            print(result.stderr)
            
        print(f"✅ انتهى التنفيذ مع كود الخروج: {result.returncode}")
        
    except Exception as e:
        print(f"❌ خطأ في تنفيذ الأمر: {e}")

def show_menu():
    """عرض القائمة الرئيسية"""
    print("\n" + "=" * 30)
    print("📋 الخيارات المتاحة:")
    print("  1. عرض الملفات والمجلدات")
    print("  2. عرض معلومات النظام") 
    print("  3. تنفيذ أمر مخصص")
    print("  4. إنشاء ملف جديد")
    print("  5. قراءة ملف")
    print("  0. خروج")
    print("=" * 30)

def create_file():
    """إنشاء ملف جديد"""
    filename = input("📝 اسم الملف الجديد: ").strip()
    if filename:
        try:
            content = input("📄 محتوى الملف (اختياري): ")
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ تم إنشاء الملف '{filename}' بنجاح!")
        except Exception as e:
            print(f"❌ خطأ في إنشاء الملف: {e}")
    else:
        print("❌ يجب إدخال اسم الملف")

def read_file():
    """قراءة محتوى ملف"""
    filename = input("📖 اسم الملف للقراءة: ").strip()
    if filename and os.path.exists(filename):
        try:
            with open(filename, 'r', encoding='utf-8') as f:
                content = f.read()
            print(f"\n📄 محتوى الملف '{filename}':")
            print("-" * 30)
            print(content)
            print("-" * 30)
        except Exception as e:
            print(f"❌ خطأ في قراءة الملف: {e}")
    else:
        print("❌ الملف غير موجود")

def main():
    """الدالة الرئيسية"""
    try:
        display_header()
        
        while True:
            show_menu()
            choice = input("\n🔢 اختر رقماً من القائمة: ").strip()
            
            if choice == "1":
                list_files()
            elif choice == "2":
                show_system_info()
            elif choice == "3":
                command = input("💻 اكتب الأمر المراد تنفيذه: ").strip()
                if command:
                    execute_command(command)
                else:
                    print("❌ يجب إدخال أمر")
            elif choice == "4":
                create_file()
            elif choice == "5":
                read_file()
            elif choice == "0":
                print("\n👋 شكراً لاستخدام التطبيق!")
                break
            else:
                print("❌ خيار غير صحيح، حاول مرة أخرى")
            
            input("\n⏎ اضغط Enter للمتابعة...")
            
    except KeyboardInterrupt:
        print("\n\n👋 تم إنهاء التطبيق بواسطة المستخدم")
    except Exception as e:
        print(f"\n❌ خطأ غير متوقع: {e}")

if __name__ == "__main__":
    main()