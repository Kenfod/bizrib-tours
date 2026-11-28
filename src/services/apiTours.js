import supabase, { supabaseUrl } from "./supabase";

export async function getTours() {
  const { data, error } = await supabase.from("tours").select("*");

  if (error) {
    console.error(error);
    throw new Error("Tour trips could not be loaded");
  }

  return data;
}

export async function createEditTour(newTour, id) {
  const hasImagePath = newTour.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${newTour.image.name}`.replaceAll(
    "/",
    "",
  );
  const imagePath = hasImagePath
    ? newTour.image
    : `${supabaseUrl}/storage/v1/object/public/tour-images/${imageName}`;

  // 1. Create/Edit Tour Trip
  let query = supabase.from("tours");

  //  A) CREATE
  if (!id) query = query.insert([{ ...newTour, image: imagePath }]);

  // B) EDIT
  if (id) query = query.update({ ...newTour, image: imagePath }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("Tour trip could not be created");
  }

  // 2. Upload image(skip if keeping existing image URL)
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("tour-images")
    .upload(imageName, newTour.image);

  // 3. Delete cabin IF there was an error uploading the image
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
