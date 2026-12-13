import {LoadingUI} from "@/app/components/(loading_ui)/LoadingUI";

export default function Loading() {
  return (
    <div className="flex min-h-100 items-center justify-center">
      <LoadingUI whatisloading="events" />
    </div>
  );
}
