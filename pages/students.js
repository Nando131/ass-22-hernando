import { Tabs, Table, Spin } from "antd";
import { useState } from "react";

export default function Students({ students, posts }) {
  const [loading, setLoading] = useState(false);

  const studentColumns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
  ];

  const postColumns = [
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Body", dataIndex: "body", key: "body" },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1>Student & Post Dashboard</h1>
      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: "1",
            label: "Student List",
            children: (
              <Spin spinning={loading}>
                <Table dataSource={students} columns={studentColumns} rowKey="id" />
              </Spin>
            ),
          },
          {
            key: "2",
            label: "Recent Posts",
            children: (
              <Spin spinning={loading}>
                <Table dataSource={posts} columns={postColumns} rowKey="id" />
              </Spin>
            ),
          },
        ]}
      />
    </div>
  );
}

export async function getStaticProps() {
  const resStudents = await fetch("https://jsonplaceholder.typicode.com/users");
  const students = await resStudents.json();

  const resPosts = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await resPosts.json();

  return {
    props: { students, posts },
  };
}
