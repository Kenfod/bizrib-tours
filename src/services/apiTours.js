import supabase, { supabaseUrl } from "./supabase";

export async function getTours() {
  const { data, error } = await supabase.from("tours").select("*");

  if (error) {
    console.error(error);
    throw new Error("Tour trips could not be loaded");
  }

  return data;
}

export async function createTour(newTour) {
  const imageName = `${Math.random()}-${newTour.image.name}`.replaceAll(
    "/",
    "",
  );
  const imagePath = `${supabaseUrl}/storage/v1/object/public/tour-images/${imageName}`;

  // 1. Create Tour Trip
  const { data, error } = await supabase
    .from("tours")
    .insert([{ ...newTour, image: imagePath }])
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Tour trip could not be created");
  }

  // 2. Upload image
  const { error: storageError } = await supabase.storage
    .from("tour-images")
    .upload(imageName, newTour.image);

  // 3. Delete cabin IF there was an error uploading image
  if (storageError) {
    await supabase.from("tours").delete().eq("id", data.id);
    console.error(storageError);
    throw new Error(
      "Tour image could not be uploaded and the tour trip was not created",
    );
  }

  return data;
}

export async function deleteTour(id) {
  const { data, error } = await supabase.from("tours").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Tour trip could not be deleted");
  }

  return data;
}
