export interface PropertyImageAuditAttempt {
  kind: string;
  url: string;
  ok: boolean;
  status: number | null;
  contentType: string | null;
  bytes: number | null;
  error: string | null;
}

export interface PropertyImageAuditSelected {
  kind: string;
  url: string;
  localPath: string;
  fileName: string;
  contentType: string;
  bytes: number;
  sha256: string;
}

export interface PropertyImageAuditRecord {
  propertyId: number;
  externalListingId: string;
  publicTitle: string;
  requestedArea: string;
  listingUrl: string;
  sourceWebsite: string;
  sourceSearchUrl: string;
  sourceImageUrl: string;
  originalCoverPhotoUrl: string;
  selected: PropertyImageAuditSelected | null;
  imageAuditStatus: 'clean_original' | 'pending_visual_review' | 'download_failed';
  visibility: 'public' | 'blocked_until_clean_review' | 'blocked_no_source_image';
  attempts: PropertyImageAuditAttempt[];
}

export interface PropertyImageAuditManifest {
  generatedAt: string;
  policy: string;
  records: PropertyImageAuditRecord[];
}

export const PROPERTY_IMAGE_AUDIT_MANIFEST = {
    "generatedAt":  "2026-07-08T14:40:28.2081381Z",
    "policy":  "Exact source bytes only. No editing, cropping, recompression, AI, stock, or replacement imagery.",
    "records":  [
                    {
                        "propertyId":  1,
                        "externalListingId":  "54385929",
                        "publicTitle":  "Demolish Able House For Sale In F6/1",
                        "requestedArea":  "F 6",
                        "listingUrl":  "https://www.zameen.com/Property/f_6_f-6_1_demolish_able_house_for_sale_in_f6_1-54385929-3299-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_F_6-164-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303798307-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303798307/512f1a21189748ad9850a69bb7e1b8d2",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303798307/512f1a21189748ad9850a69bb7e1b8d2",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303798307-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303798307-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  2,
                        "externalListingId":  "53318365",
                        "publicTitle":  "Brand New House Is For Sale In F-6",
                        "requestedArea":  "F 6",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_f-6_brand_new_house_is_for_sale_in_f-6-53318365-164-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_F_6-164-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/301398098-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301398098/feb4b2297c95431aa762e858e1be75b1",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301398098/feb4b2297c95431aa762e858e1be75b1",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301398098-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301398098-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  3,
                        "externalListingId":  "54430414",
                        "publicTitle":  "Beautiful House for Sale in F-7/1, Islamabad - Prime Location.",
                        "requestedArea":  "F 7",
                        "listingUrl":  "https://www.zameen.com/Property/f_7_f-7_1_beautiful_house_for_sale_in_f-7_1_islamabad_-_prime_location-54430414-3307-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_F_7-165-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/304245377-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304245377/41c93b4df3e24d879b1861c432b9c80e",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304245377/41c93b4df3e24d879b1861c432b9c80e",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304245377-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304245377-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  4,
                        "externalListingId":  "54417333",
                        "publicTitle":  "Beautiful Furnished House three side corner available for Sale in F-7, Islamabad",
                        "requestedArea":  "F 7",
                        "listingUrl":  "https://www.zameen.com/Property/f_7_f-7_1_beautiful_furnished_house_three_side_corner_available_for_sale_in_f-7_islamabad-54417333-3307-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_F_7-165-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/304149783-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304149783/f0dda6e2f977434e96c489abf4de0612",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304149783/f0dda6e2f977434e96c489abf4de0612",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304149783-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304149783-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  5,
                        "externalListingId":  "54381670",
                        "publicTitle":  "2642 Square Feet Flat For Sale In The Centaurus",
                        "requestedArea":  "F 8",
                        "listingUrl":  "https://www.zameen.com/Property/f_8_the_centaurus_2642_square_feet_flat_for_sale_in_the_centaurus-54381670-8349-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_F_8-166-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303752731-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303752731/b3cecb18706c462191962d6d0bdf9791",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303752731/b3cecb18706c462191962d6d0bdf9791",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303752731-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303752731-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  6,
                        "externalListingId":  "53492626",
                        "publicTitle":  "Brand New Designer House For Sale In F-8",
                        "requestedArea":  "F 8",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_f-8_brand_new_designer_house_for_sale_in_f-8-53492626-166-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_F_8-166-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/301398180-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301398180/1527ff17bb874880b2a05624652bfddf",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301398180/1527ff17bb874880b2a05624652bfddf",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301398180-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301398180-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  7,
                        "externalListingId":  "52833466",
                        "publicTitle":  "3 Kanal Triple Storey Mansion On CORNER House Is Available For Sale In Sec F Dha Ph 01 Islamabad",
                        "requestedArea":  "DHA Phase I",
                        "listingUrl":  "https://www.zameen.com/Property/dha_defence_phase_1_dha_phase_1_-_sector_f_3_kanal_triple_storey_mansion_on_corner_house_is_available_for_sale_in_sec_f_dha_ph_01_islamabad-52833466-8226-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_DHA_Defence_Phase_1-376-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303055231-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303055231/b9ea49d826a442c3946c83bb94651213",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303055231/b9ea49d826a442c3946c83bb94651213",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303055231-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303055231-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  8,
                        "externalListingId":  "54153166",
                        "publicTitle":  "South Face Brand New House For Sale Sector A Dha Phase 1",
                        "requestedArea":  "DHA Phase I",
                        "listingUrl":  "https://www.zameen.com/Property/dha_defence_dha_defence_phase_1_south_face_brand_new_house_for_sale_sector_a_dha_phase_1-54153166-376-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_DHA_Defence_Phase_1-376-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/300854148-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/300854148/ed846d500e5645bb806aa3c26ef194ae",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/300854148/ed846d500e5645bb806aa3c26ef194ae",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/300854148-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/300854148-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  9,
                        "externalListingId":  "54363269",
                        "publicTitle":  "Two Bedroom Flat For Sale In Defence Residency Near Gate # 2 DHA-2 Islamabad",
                        "requestedArea":  "DHA Phase II",
                        "listingUrl":  "https://www.zameen.com/Property/dha_defence_phase_2_defence_residency_two_bedroom_flat_for_sale_in_defence_residency_near_gate_2_dha-2_islamabad-54363269-9914-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_DHA_Defence_Phase_2-339-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303044160-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303044160/8c75d9eee27745758c324978d2ff9f18",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303044160/8c75d9eee27745758c324978d2ff9f18",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303044160-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303044160-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  10,
                        "externalListingId":  "54347590",
                        "publicTitle":  "1102 Square Feet Flat For Sale In The Perfect Location Of Defence Residency",
                        "requestedArea":  "DHA Phase II",
                        "listingUrl":  "https://www.zameen.com/Property/dha_defence_phase_2_defence_residency_1102_square_feet_flat_for_sale_in_the_perfect_location_of_defence_residency-54347590-9914-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_DHA_Defence_Phase_2-339-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/302664062-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/302664062/ac131e04e7a546f6aef1d62ad6ec388a",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/302664062/ac131e04e7a546f6aef1d62ad6ec388a",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/302664062-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/302664062-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  11,
                        "externalListingId":  "54400429",
                        "publicTitle":  "Luxury Brand New Semi-Furnished Designer House For Sale | Sector A, Bahria Enclave",
                        "requestedArea":  "Bahria Town",
                        "listingUrl":  "https://www.zameen.com/Property/bahria_enclave_bahria_enclave_-_sector_a_luxury_brand_new_semi-furnished_designer_house_for_sale_sector_a_bahria_enclave-54400429-11970-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Bahria_Town-383-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303940727-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303940727/89165292f6a643aea6db8f0050266eee",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303940727/89165292f6a643aea6db8f0050266eee",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303940727-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303940727-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  12,
                        "externalListingId":  "53557692",
                        "publicTitle":  "The Galleria 3 Bed Apartment 1695 Square Feet Brand New on 6th Floor Sun facing Available for Sale",
                        "requestedArea":  "Bahria Town",
                        "listingUrl":  "https://www.zameen.com/Property/bahria_enclave_the_galleria_the_galleria_3_bed_apartment_1695_square_feet_brand_new_on_6th_floor_sun_facing_available_for_sale-53557692-10002-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Bahria_Town-383-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/302116231-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/302116231/f7ded1dc473d482e8e1f54bdd31874f0",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/302116231/f7ded1dc473d482e8e1f54bdd31874f0",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/302116231-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/302116231-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  13,
                        "externalListingId":  "54366666",
                        "publicTitle":  "Hot Investor Deal | 5 Kanal Fully Built Designer Farmhouse For Sale",
                        "requestedArea":  "Gulberg Greens",
                        "listingUrl":  "https://www.zameen.com/Property/gulberg_greens_gulberg_greens_-_executive_block_hot_investor_deal_5_kanal_fully_built_designer_farmhouse_for_sale-54366666-10386-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Gulberg_Gulberg_Greens-8312-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303118486-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303118486/4d0ad41b914f4d049e92d2496dd770fe",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303118486/4d0ad41b914f4d049e92d2496dd770fe",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303118486-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303118486-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  14,
                        "externalListingId":  "54433204",
                        "publicTitle":  "2 Bed Fully Luxury Furnished Apartment Available For Sale Skypark One",
                        "requestedArea":  "Gulberg Greens",
                        "listingUrl":  "https://www.zameen.com/Property/gulberg_greens_skypark_one_2_bed_fully_luxury_furnished_apartment_available_for_sale_skypark_one-54433204-15266-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Gulberg_Gulberg_Greens-8312-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/304268673-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304268673/6af9ce38e6f34158bc414276c623078d",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304268673/6af9ce38e6f34158bc414276c623078d",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304268673-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304268673-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  15,
                        "externalListingId":  "53323986",
                        "publicTitle":  "2 Bed Apartment 1350 Square Feet In Mall Of Islamabad On 17th Floor Sun-facing Available For Sale",
                        "requestedArea":  "Blue Area",
                        "listingUrl":  "https://www.zameen.com/Property/blue_area_mall_of_islamabad_2_bed_apartment_1350_square_feet_in_mall_of_islamabad_on_17th_floor_sun-facing_available_for_sale-53323986-17132-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Blue_Area-157-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/301605146-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301605146/ca920c465c0642b2af71b21187722796",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301605146/ca920c465c0642b2af71b21187722796",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301605146-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301605146-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  16,
                        "externalListingId":  "54322315",
                        "publicTitle":  "1497 Square Feet Flat In Only Rs. 80000000",
                        "requestedArea":  "Blue Area",
                        "listingUrl":  "https://www.zameen.com/Property/blue_area_elysium_mall_1497_square_feet_flat_in_only_rs_80000000-54322315-10739-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Blue_Area-157-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/301196131-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301196131/1a26c9063842415a98ecb39d8381f3dc",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/301196131/1a26c9063842415a98ecb39d8381f3dc",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301196131-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/301196131-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  17,
                        "externalListingId":  "54429768",
                        "publicTitle":  "8 marla bouble unit corner house available for sale in Banigala",
                        "requestedArea":  "Bani Gala",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_bani_gala_8_marla_bouble_unit_corner_house_available_for_sale_in_banigala-54429768-340-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Bani_Gala-340-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/304239463-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304239463/da4bba950f9c495f861d98d0bf2f9de9",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/304239463/da4bba950f9c495f861d98d0bf2f9de9",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304239463-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/304239463-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  18,
                        "externalListingId":  "54385846",
                        "publicTitle":  "10 Marla House For Sale In Bani Gala",
                        "requestedArea":  "Bani Gala",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_bani_gala_10_marla_house_for_sale_in_bani_gala-54385846-340-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_Bani_Gala-340-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303797664-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303797664/27c02b77146b4e24903a2fc48a712be1",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303797664/27c02b77146b4e24903a2fc48a712be1",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303797664-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303797664-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  19,
                        "externalListingId":  "54391950",
                        "publicTitle":  "E7 Beautiful House For Sale 1000 Square Yards Cda Transfer",
                        "requestedArea":  "E 7",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_e-7_e7_beautiful_house_for_sale_1000_square_yards_cda_transfer-54391950-343-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_E_7-343-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303859922-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303859922/eecb8003660546ec9a4de6e49d54f026",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303859922/eecb8003660546ec9a4de6e49d54f026",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303859922-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303859922-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  20,
                        "externalListingId":  "53045450",
                        "publicTitle":  "Beautiful Prime Location House E-7 For Sale",
                        "requestedArea":  "E 7",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_e-7_beautiful_prime_location_house_e-7_for_sale-53045450-343-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_E_7-343-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303333032-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303333032/d17a86b4079646b48ccbae5816d9acc8",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303333032/d17a86b4079646b48ccbae5816d9acc8",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303333032-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303333032-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  21,
                        "externalListingId":  "54395160",
                        "publicTitle":  "Double Story House For Sale in G-6",
                        "requestedArea":  "G 6",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_g-6_double_story_house_for_sale_in_g-6-54395160-169-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_G_6-169-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303892764-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303892764/d4efdd8df4a54ec5ae46c0319d136f4d",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303892764/d4efdd8df4a54ec5ae46c0319d136f4d",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303892764-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303892764-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  22,
                        "externalListingId":  "52142556",
                        "publicTitle":  "A 2200 Square Feet House Has Landed On Market In G-6",
                        "requestedArea":  "G 6",
                        "listingUrl":  "https://www.zameen.com/Property/islamabad_g-6_a_2200_square_feet_house_has_landed_on_market_in_g-6-52142556-169-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_G_6-169-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/300509247-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/300509247/8ee5775e7d8243dfb64ee427c089963b",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/300509247/8ee5775e7d8243dfb64ee427c089963b",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/300509247-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/300509247-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  23,
                        "externalListingId":  "54367609",
                        "publicTitle":  "Triple Storey House Available For Sale In G-7/4",
                        "requestedArea":  "G 7",
                        "listingUrl":  "https://www.zameen.com/Property/g_7_g-7_4_triple_storey_house_available_for_sale_in_g-7_4-54367609-3372-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_G__7-563-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/303131392-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303131392/c8d958691fad4a3aa41a03722f6297ce",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/303131392/c8d958691fad4a3aa41a03722f6297ce",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303131392-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/303131392-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    },
                    {
                        "propertyId":  24,
                        "externalListingId":  "54168360",
                        "publicTitle":  "House For Sale",
                        "requestedArea":  "G 7",
                        "listingUrl":  "https://www.zameen.com/Property/g_7_g-7_2_house_for_sale-54168360-3370-1.html",
                        "sourceWebsite":  "Zameen.com",
                        "sourceSearchUrl":  "https://www.zameen.com/Homes/Islamabad_G__7-563-1.html",
                        "sourceImageUrl":  "https://media.zameen.com/thumbnails/299633477-400x300.jpeg",
                        "originalCoverPhotoUrl":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/299633477/84908e654d52448a88e67ed60a4c16fd",
                        "selected":  null,
                        "imageAuditStatus":  "download_failed",
                        "visibility":  "blocked_no_source_image",
                        "attempts":  [
                                         {
                                             "kind":  "originalCoverPhotoUrl",
                                             "url":  "https://zameen-dev.s3.eu-west-1.amazonaws.com/image/299633477/84908e654d52448a88e67ed60a4c16fd",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "mainImageUrl",
                                             "url":  "https://media.zameen.com/thumbnails/299633477-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         },
                                         {
                                             "kind":  "thumbnailJpegUrl",
                                             "url":  "https://media.zameen.com/thumbnails/299633477-400x300.jpeg",
                                             "ok":  false,
                                             "status":  null,
                                             "contentType":  null,
                                             "bytes":  null,
                                             "error":  "Exception calling \"DownloadData\" with \"1\" argument(s): \"The underlying connection was closed: An unexpected error occurred on a receive.\""
                                         }
                                     ]
                    }
                ]
} as PropertyImageAuditManifest;

export const PROPERTY_IMAGE_AUDIT_BY_PROPERTY_ID = new Map(
  PROPERTY_IMAGE_AUDIT_MANIFEST.records.map(record => [record.propertyId, record]),
);