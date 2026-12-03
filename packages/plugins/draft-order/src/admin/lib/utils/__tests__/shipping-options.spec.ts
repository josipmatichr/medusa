import { describe, expect, it } from "@jest/globals"
import { getShippingOptionChoices } from "../shipping-options"

describe("getShippingOptionChoices", () => {
  it("keeps only outbound options for the selected location and shipping profile", () => {
    const option = (
      id: string,
      location: string,
      profile: string,
      isReturn = false
    ) => ({
      id,
      name: id,
      shipping_profile_id: profile,
      service_zone: { fulfillment_set: { location: { id: location } } },
      rules: isReturn ? [{ attribute: "is_return", value: "true" }] : [],
    })

    expect(
      getShippingOptionChoices(
        [
          option("matching", "loc_1", "profile_1"),
          option("other-location", "loc_2", "profile_1"),
          option("other-profile", "loc_1", "profile_2"),
          option("return", "loc_1", "profile_1", true),
        ],
        "loc_1",
        "profile_1"
      )
    ).toEqual([{ label: "matching", value: "matching" }])
  })
})
