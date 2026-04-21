#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""读取docx文件内容的脚本"""

import zipfile
import xml.etree.ElementTree as ET
import sys

def read_docx(file_path):
    """读取docx文件并提取文本内容"""
    try:
        # docx文件实际上是一个zip文件
        with zipfile.ZipFile(file_path, 'r') as docx:
            # 读取word/document.xml
            xml_content = docx.read('word/document.xml')
            
        # 解析XML
        tree = ET.fromstring(xml_content)
        
        # 定义命名空间
        namespaces = {
            'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
        }
        
        # 提取所有文本
        texts = []
        for elem in tree.iter():
            if elem.tag.endswith('}t'):  # w:t 元素包含文本
                if elem.text:
                    texts.append(elem.text)
        
        return ''.join(texts)
    except Exception as e:
        return f"Error reading docx: {str(e)}"

if __name__ == "__main__":
    file_path = "模型+评估pre.docx"
    content = read_docx(file_path)
    print(content)
