
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sign_UpForm } from "@/features/auth/nextjs/components/Sign_up_Form"


export default function SignUp() {
  return (
    <div className="container mx-auto p-4 max-w-[750px]">
      <Card>
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          <Sign_UpForm />
        </CardContent>
      </Card>
    </div>
  )
}
