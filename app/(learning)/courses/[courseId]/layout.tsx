import { ReactNode } from "react"

export default async function CoursePageLayout({
  children,
}: {
  
  children: ReactNode
}) {

  return (
    <div>
      <div>{children}</div>
    </div>
  )
}

