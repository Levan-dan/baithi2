'use client';

import { useEffect, useState } from 'react';

// ✅ Định nghĩa kiểu dữ liệu cho nhân viên
type Employee = {
  id: number;
  name: string;
  age: number;
  salary: number;
  department: string;
};

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  // ✅ Gọi API khi load trang
  useEffect(() => {
    fetch('http://localhost:8080/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error('❌ Lỗi khi gọi API:', err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>📋 Danh sách Nhân Viên</h1>
      <table border={1} cellPadding={5}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Tuổi</th>
            <th>Lương</th>
            <th>Phòng ban</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.age}</td>
              <td>{emp.salary}</td>
              <td>{emp.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
