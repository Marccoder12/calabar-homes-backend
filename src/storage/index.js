import { createUploadthing } from "uploadthing/express";

const f = createUploadthing();

export const uploadRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  imageUploader: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  }).onUploadComplete((data) => {
    console.log("upload completed", data);
    // In UploadThing v7+, the file URL is available at data.file.ufsUrl (or data.file.url)
  }),
};

export const downloadRuter = {};

// small change

// add download route