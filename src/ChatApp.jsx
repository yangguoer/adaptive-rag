import React, { useState } from'react';
import './App.css';

function App() {
  // 定义输入框的状态
  const [inputValue, setInputValue] = useState('');
  // 定义接口返回结果的状态
  const [result, setResult] = useState('');
  // 定义加载状态
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // 这里将 'https://example.com/api' 替换为你的实际后台接口地址
      const response = await fetch('/api/handle_request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: inputValue }),
      });
      console.log(response)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data)
      setResult(data.answer); // 假设后台返回的JSON数据中有answer字段
    } catch (error) {
      console.error('Error:', error);
      setResult('请求失败，请检查网络或稍后重试。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Ask a Question</h1>
      <input
        type="text"
        placeholder="Please enter your question."
        value={inputValue}
        onChange={handleInputChange}
      />
      <button disabled={isLoading} onClick={handleSubmit}>
        {isLoading? 'loading...' : 'submit'}
      </button>
      <h2>Response：</h2>{result && <div>{result}</div>}
    </div>
  );
}

export default App;