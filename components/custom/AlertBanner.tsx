import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Rocket, TriangleAlert } from "lucide-react";

interface AlertBannerProps {
  isCompleted: boolean;
  requiredFieldsCount: number;
  missingFieldsCount: number;
}

const AlertBanner = ({
  isCompleted,
  requiredFieldsCount,
  missingFieldsCount,
}: AlertBannerProps) => {
  return (
    <Alert
      className={`my-4 transition-all duration-300 ${
        isCompleted ? "bg-green-600 text-white" : "bg-red-600 text-white"
      } border border-solid border-transparent rounded-lg shadow-md p-4 flex items-center`}
      variant={`${isCompleted ? "complete" : "destructive"}`}
    >
      {isCompleted ? (
        <Rocket className="h-5 w-5 mr-2" />
      ) : (
        <TriangleAlert className="h-5 w-5 mr-2" />
      )}
      <div className="flex flex-col">
        <AlertTitle className="text-sm font-semibold">
          {missingFieldsCount} missing field(s) / {requiredFieldsCount} required fields
        </AlertTitle>
        <AlertDescription className="text-xs">
          {isCompleted
            ? "Great job! Ready to publish."
            : "You can only publish when all the required fields are completed."}
        </AlertDescription>
      </div>
    </Alert>
  );
};

export default AlertBanner;
